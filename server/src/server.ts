import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDatabase } from './database/connection.js';
import app from './app.js';

const bootstrap = async () => {
  await connectDatabase();
  app.listen(env.port, () => logger.info(`🚀 Stickaroo API listening on ${env.port}`));
};

bootstrap();
