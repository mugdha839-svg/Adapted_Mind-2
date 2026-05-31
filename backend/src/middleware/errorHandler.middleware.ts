/**
 * Global Error Handler Middleware
 *
 * Catches all unhandled errors and returns a consistent response.
 * Strips stack traces in production.
 */
import { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export function errorHandler(
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode ?? 500;
  const isProduction = process.env.NODE_ENV === 'production';

  // Log the full error in development
  if (!isProduction) {
    console.error('❌ Error:', err);
  } else {
    console.error(`❌ [${err.code ?? 'UNKNOWN'}] ${err.message}`);
  }

  res.status(statusCode).json({
    success: false,
    message: isProduction && statusCode === 500
      ? 'An unexpected error occurred. Please try again later.'
      : err.message,
    code: err.code ?? 'INTERNAL_ERROR',
    ...(isProduction ? {} : { stack: err.stack }),
  });
}

/**
 * Factory for creating typed application errors.
 */
export function createAppError(
  message: string,
  statusCode = 500,
  code = 'INTERNAL_ERROR'
): AppError {
  const error = new Error(message) as AppError;
  error.statusCode = statusCode;
  error.code = code;
  return error;
}
