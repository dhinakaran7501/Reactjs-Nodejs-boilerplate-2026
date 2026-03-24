import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import config from '../config';

/**
 * Helmet secures HTTP headers (XSS, clickjacking, etc.)
 */
export const helmetMiddleware = helmet({
  contentSecurityPolicy: config.nodeEnv === 'production',
  crossOriginEmbedderPolicy: false, // set true if you don't need third-party embeds
});

/**
 * Rate limiter to prevent abuse (DDoS, brute force).
 * Uses env: RATE_LIMIT_WINDOW_MS, RATE_LIMIT_MAX
 */
export const rateLimitMiddleware = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
