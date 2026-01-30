import 'tsconfig-paths/register';
import app from './app';
import { connectDB, env, logger } from '@config';

const startDevServer = async () => {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      logger.info(`[DEV] Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error({ error }, 'Failed to start server in dev');
    process.exit(1);
  }
};

if (require.main === module) {
  startDevServer();
}