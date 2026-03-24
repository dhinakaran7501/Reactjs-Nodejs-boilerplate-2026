import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

/**
 * Logs each request with method, path, status, duration and requestId.
 * Must run after requestIdMiddleware. Call next() and then log on finish.
 */
export const routeLoggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const start = Date.now();
  (req as Request & { startTime: number }).startTime = start;

  res.on('finish', () => {
    const duration = Date.now() - start;
    const logPayload = {
      requestId: (req as Request & { requestId: string }).requestId,
      method: req.method,
      statusCode: res.statusCode,
      // path: req.originalUrl || req.url,
      // durationMs: duration,
      // userAgent: req.get('user-agent')?.slice(0, 80),
    };
    const message = `${req.method} ${req.originalUrl || req.url} ${res.statusCode} - ${duration}ms [${(req as Request & { requestId: string }).requestId}]`;
    if (res.statusCode >= 500) {
      logger.error(message, logPayload);
    } else if (res.statusCode >= 400) {
      logger.warn(message, logPayload);
    } else {
      logger.http(message, logPayload);
    }
  });

  next();
};
