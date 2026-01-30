import { Request, Response, NextFunction } from 'express';
import { logger } from '@config';

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  logger.error({ err });

  res.status(500).json({
    message: err.message || 'Internal server error',
  });
};