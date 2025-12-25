import 'dotenv/config';
import express from 'express';
import connectDB from './config/database.js';
import indexRoutes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { NotFoundError } from './errors/AppError.js';
import logger from './utils/logger.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', indexRoutes);

app.use((req, res, next) => {
  next(new NotFoundError(`Route ${req.originalUrl} not found`));
});

app.use(errorHandler);

const initServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`, { port: PORT });
    });
  } catch (err) {
    logger.error('Failed to start server - MongoDB connection error', {
      error: err.message,
      stack: err.stack,
    });
    process.exit(1);
  }
};

initServer();

export default app;
