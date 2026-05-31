/**
 * AI Service — Claude / OpenAI Adapter
 *
 * Provides a unified interface for calling AI providers.
 * Implements: Claude primary → OpenAI fallback → pre-stored fallback.
 */
import axios from 'axios';
import { ZodSchema } from 'zod';
import { cacheService } from './cache.service';

interface AICallOptions {
  systemPrompt: string;
  userPrompt: string;
  maxTokens?: number;
  temperature?: number;
}

interface AIResponse {
  content: string;
  tokenCount: number;
  provider: 'claude' | 'openai';
}

/**
 * Call Claude API (Anthropic).
 */
async function callClaude(options: AICallOptions): Promise<AIResponse> {
  const apiKey = process.env.CLAUDE_API_KEY;
  if (!apiKey) throw new Error('CLAUDE_API_KEY not configured');

  const response = await axios.post(
    'https://api.anthropic.com/v1/messages',
    {
      model: 'claude-sonnet-4-20250514',
      max_tokens: options.maxTokens ?? 2048,
      temperature: options.temperature ?? 0.7,
      system: options.systemPrompt,
      messages: [
        {
          role: 'user',
          content: options.userPrompt,
        },
      ],
    },
    {
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      timeout: 30000,
    }
  );

  const textBlock = response.data.content.find(
    (block: { type: string }) => block.type === 'text'
  );

  return {
    content: textBlock?.text ?? '',
    tokenCount:
      (response.data.usage?.input_tokens ?? 0) +
      (response.data.usage?.output_tokens ?? 0),
    provider: 'claude',
  };
}

/**
 * Call OpenAI API (fallback).
 */
async function callOpenAI(options: AICallOptions): Promise<AIResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY not configured');

  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4o',
      max_tokens: options.maxTokens ?? 2048,
      temperature: options.temperature ?? 0.7,
      messages: [
        { role: 'system', content: options.systemPrompt },
        { role: 'user', content: options.userPrompt },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    }
  );

  const choice = response.data.choices[0];

  return {
    content: choice?.message?.content ?? '',
    tokenCount: response.data.usage?.total_tokens ?? 0,
    provider: 'openai',
  };
}

/**
 * Extract JSON from AI response text.
 * Handles cases where AI wraps JSON in markdown code fences.
 */
function extractJSON(text: string): string {
  // Try to extract from markdown code fence
  const jsonMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
  if (jsonMatch?.[1]) return jsonMatch[1].trim();

  // Try to find raw JSON array or object
  const arrayMatch = text.match(/\[[\s\S]*\]/);
  if (arrayMatch) return arrayMatch[0];

  const objectMatch = text.match(/\{[\s\S]*\}/);
  if (objectMatch) return objectMatch[0];

  return text.trim();
}

/**
 * Generate AI response with caching and fallback.
 *
 * Flow: Cache check → Claude → OpenAI → Fallback function
 *
 * @param cacheKey - Unique key for caching this request
 * @param options - AI call options (prompts, params)
 * @param schema - Zod schema to validate parsed response
 * @param fallbackFn - Function to call if all AI providers fail
 */
export async function generateWithFallback<T>(
  cacheKey: string,
  options: AICallOptions,
  schema: ZodSchema<T>,
  fallbackFn: () => Promise<T>
): Promise<{ data: T; cached: boolean; provider: string }> {
  // 1. Check cache
  const cached = await cacheService.get<T>(cacheKey);
  if (cached) {
    return { data: cached, cached: true, provider: 'cache' };
  }

  // 2. Try Claude
  try {
    const claudeResponse = await callClaude(options);
    const jsonStr = extractJSON(claudeResponse.content);
    const parsed = schema.safeParse(JSON.parse(jsonStr));

    if (parsed.success) {
      // Cache successful response
      await cacheService.set(cacheKey, parsed.data, claudeResponse.tokenCount);
      return { data: parsed.data, cached: false, provider: 'claude' };
    }
    console.warn('Claude response failed validation:', parsed.error.issues);
  } catch (error) {
    console.error('Claude API error:', error instanceof Error ? error.message : error);
  }

  // 3. Try OpenAI fallback
  try {
    const oaiResponse = await callOpenAI(options);
    const jsonStr = extractJSON(oaiResponse.content);
    const parsed = schema.safeParse(JSON.parse(jsonStr));

    if (parsed.success) {
      await cacheService.set(cacheKey, parsed.data, oaiResponse.tokenCount);
      return { data: parsed.data, cached: false, provider: 'openai' };
    }
    console.warn('OpenAI response failed validation:', parsed.error.issues);
  } catch (error) {
    console.error('OpenAI API error:', error instanceof Error ? error.message : error);
  }

  // 4. Fall back to pre-stored data
  console.warn('All AI providers failed. Using fallback.');
  const fallbackData = await fallbackFn();
  return { data: fallbackData, cached: false, provider: 'fallback' };
}
