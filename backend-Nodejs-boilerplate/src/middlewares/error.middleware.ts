import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import logger from '../utils/logger';
import { AppError } from '../errors/AppError';
import config from '../config';

const getRequestId = (req: Request): string | undefined =>
  (req as Request & { requestId?: string }).requestId;

/**
 * Central error handler. Handles AppError, Zod, Prisma, and unknown errors.
 * In production, we don't expose stack or internal messages for non-operational errors.
 */
export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  void _next;
  const requestId = getRequestId(req);

  // Log with requestId for tracing
  logger.error(err instanceof Error ? err.message : String(err), {
    requestId,
    stack: err instanceof Error ? err.stack : undefined,
  });

  let statusCode = 500;
  let message = 'Internal Server Error';
  let isOperational = false;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    isOperational = err.isOperational;
  } else if (err instanceof ZodError) {
    statusCode = 400;
    message = err.flatten().fieldErrors
      ? Object.entries(err.flatten().fieldErrors)
          .map(([k, v]) => `${k}: ${(v as string[]).join(', ')}`)
          .join('; ')
      : 'Validation failed';
    isOperational = true;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        statusCode = 409;
        message = 'A record with this value already exists';
        break;
      case 'P2025':
        statusCode = 404;
        message = 'Record not found';
        break;
      default:
        statusCode = 400;
        message =
          config.nodeEnv === 'production' ? 'Database error' : err.message;
    }
    isOperational = true;
  } else if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message =
      config.nodeEnv === 'production' ? 'Invalid request data' : err.message;
    isOperational = true;
  } else if (err instanceof Error) {
    message =
      config.nodeEnv === 'production' && !isOperational
        ? 'Internal Server Error'
        : err.message;
  }

  const payload: Record<string, unknown> = {
    status: 'error',
    statusCode,
    message,
    ...(requestId && { requestId }),
  };

  res.status(statusCode).json(payload);
};

/**
 * 404 handler for unmatched routes. Must be registered after all routes.
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  const requestId = getRequestId(req);
  res.status(404).json({
    status: 'error',
    statusCode: 404,
    message: `Route ${req.method} ${req.originalUrl} not found`,
    ...(requestId && { requestId }),
  });
};
