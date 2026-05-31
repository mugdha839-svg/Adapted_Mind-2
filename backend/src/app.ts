/**
 * Express Application Setup
 *
 * Configures middleware stack and mounts route handlers.
 */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler.middleware';
import { aiRoutes } from './routes/ai.routes';
import { reportRoutes } from './routes/report.routes';

// Load environment variables
import 'dotenv/config';

const app = express();

// ─── Global Middleware ────────────────────────────────────
app.use(helmet());

// CORS configuration
const allowedOrigins = (process.env.ALLOWED_ORIGINS ?? 'http://localhost:8081')
  .split(',')
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Health Check ─────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'AdaptEd Mind API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ─── Route Mounting ───────────────────────────────────────
app.use('/api/ai', aiRoutes);
app.use('/api/reports', reportRoutes);

// ─── 404 Handler ──────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    code: 'NOT_FOUND',
  });
});

// ─── Error Handler (must be last) ─────────────────────────
app.use(errorHandler);

export { app };
