import app from './app';
import config from './config';
import logger from './utils/logger';

// Process-level error boundary: unhandled rejections
process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled Rejection', reason);
  process.exit(1);
});

// Process-level error boundary: uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  logger.error('Uncaught Exception', err);
  process.exit(1);
});

app.listen(config.port, () => {
  logger.info(`App is listening on port ${config.port}`);
});
