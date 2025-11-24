import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export const connectDatabase = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    logger.info('🗄️ MongoDB connected');
  } catch (error) {
    logger.error(error, 'Mongo connection error');
    process.exit(1);
  }
};
