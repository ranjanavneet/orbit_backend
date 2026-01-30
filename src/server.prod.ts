import 'module-alias/register';
import app from './app';
import { connectDB, env, logger } from '@config';

const startProdServer = async () => {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      logger.info(`[PROD] Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error({ error }, 'Failed to start server in prod');
    process.exit(1);
  }
};

startProdServer();