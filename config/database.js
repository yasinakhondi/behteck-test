import mongoose from 'mongoose';
import logger from '../utils/logger.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_ADRESS, {});
    logger.info('MongoDB connected successfully', {
      host: conn.connection.host,
      name: conn.connection.name,
    });
  } catch (error) {
    logger.error('Database connection error', {
      error: error.message,
      stack: error.stack,
    });
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  logger.error('MongoDB connection error', {
    error: err.message,
    stack: err.stack,
  });
});

export default connectDB;
