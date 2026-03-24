import express, { Request, Response } from 'express';
import cors from 'cors';
import config from './config';
import rootRouter from './routes';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { requestIdMiddleware } from './middlewares/requestId.middleware';
import { routeLoggerMiddleware } from './middlewares/routeLogger.middleware';
import {
  helmetMiddleware,
  rateLimitMiddleware,
} from './middlewares/security.middleware';
import prisma from './config/db';
import logger from './utils/logger';

const app = express();

// Security (order matters: helmet first, then rate limit)
app.use(helmetMiddleware);
app.use(rateLimitMiddleware);

app.use(
  cors({
    origin: config.corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request ID for tracing
app.use(requestIdMiddleware);
// Per-route logging (method, path, status, duration, requestId)
app.use(routeLoggerMiddleware);

app.use('/api/v1', rootRouter);

app.get('/', (_req: Request, res: Response) => {
  res.send('Server is running properly.');
});

// Health check
app.get('/health', async (_req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'OK', database: 'connected' });
  } catch (error) {
    logger.error('Database connection failed', error);
    res.status(500).json({ status: 'ERROR', database: 'disconnected' });
  }
});

// 404 for unmatched routes
app.use(notFoundHandler);

// Central error handler (must be last)
app.use(errorHandler);

export default app;
