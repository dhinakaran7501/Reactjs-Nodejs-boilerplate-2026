import winston, { format } from 'winston';

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

const customLevels = {
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    verbose: 4,
    debug: 5,
    silly: 6,
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    http: 'magenta',
    verbose: 'cyan',
    debug: 'blue',
    silly: 'rainbow',
  },
};

winston.addColors(customLevels.colors);

const { combine, timestamp, colorize, label, printf, json } = format;

const devFormat = printf(
  ({ level, message, label: l, timestamp: ts, ...meta }) => {
    const metaStr =
      Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : '';
    return `${ts} [${l}] ${level}: ${message}${metaStr}`;
  },
);

const logger = winston.createLogger({
  levels: customLevels.levels,
  format: combine(
    label({ label: 'app' }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    isProd ? json() : combine(colorize({ all: true }), devFormat),
  ),
  defaultMeta: { service: 'backend' },
  transports: [
    new winston.transports.Console({
      format: isProd ? undefined : combine(colorize({ all: true }), devFormat),
    }),
  ],
});

export default logger;
