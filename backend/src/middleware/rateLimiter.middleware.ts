/**
 * Rate Limiter Middleware
 *
 * Limits AI endpoints to prevent abuse and control API costs.
 */
import rateLimit from 'express-rate-limit';

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '60000', 10);
const maxRequests = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS ?? '10', 10);

/**
 * Rate limiter for AI endpoints (expensive API calls).
 * Default: 10 requests per minute per IP.
 */
export const aiRateLimiter = rateLimit({
  windowMs,
  max: maxRequests,
  message: {
    success: false,
    message: `Too many requests. Please wait before generating more content. Limit: ${maxRequests} requests per ${windowMs / 1000} seconds.`,
    code: 'RATE_LIMITED',
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    // Use Firebase UID if available, fall back to IP
    const authReq = req as { user?: { uid: string } };
    return authReq.user?.uid ?? req.ip ?? 'unknown';
  },
});

/**
 * General rate limiter for non-AI endpoints.
 * Default: 100 requests per minute per IP.
 */
export const generalRateLimiter = rateLimit({
  windowMs: 60000,
  max: 100,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
    code: 'RATE_LIMITED',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
