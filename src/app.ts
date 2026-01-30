import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

import { env } from '@config';
import { errorMiddleware } from '@middlewares/error.middleware';
import { notFoundMiddleware } from '@middlewares/notFound.middleware';

import healthRoute from '@routes/health.route';
// import authRoutes from '@modules/auth/v1/auth.routes';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/health', healthRoute);
// app.use('/api/v1/auth', authRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;