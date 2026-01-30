import dotenv from 'dotenv';

dotenv.config();

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 4000),
  MONGO_URI: requireEnv('MONGO_URI'),
  JWT: {
    SECRET: requireEnv('JWT_SECRET'),
    EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? '7d',
  },
  LOG_LEVEL: process.env.LOG_LEVEL ?? 'info',
  CORS_ORIGIN: process.env.CORS_ORIGIN?.split(',') ?? [
    'http://localhost:3000',
  ],
} as const;