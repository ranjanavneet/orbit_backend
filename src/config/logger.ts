import pino from 'pino';
import path from 'path';
import fs from 'fs';
import { env } from './env';

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logger = env.NODE_ENV === 'production' 
  ? pino({
      level: env.LOG_LEVEL || 'info',
      base: { pid: false },
      transport: {
        targets: [
          {
            target: 'pino/file',
            level: 'info',
            options: { destination: path.join(logsDir, 'app.log') },
          },
          {
            target: 'pino/file',
            level: 'error',
            options: { destination: path.join(logsDir, 'error.log') },
          },
        ],
      },
    })
  : pino({
      level: env.LOG_LEVEL || 'debug',
      transport: {
        target: 'pino-pretty',
        options: { colorize: true, translateTime: 'SYS:standard' },
      },
    });

export { logger };