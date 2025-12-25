import logger from '../utils/logger.js';

export const errorHandler = (err, req, res, next) => {
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    statusCode: err.statusCode,
    code: err.code,
    name: err.name,
    path: req.path,
    method: req.method,
    url: req.originalUrl,
  });

  // AppError (custom errors)
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      status: err.statusCode,
      success: false,
      error: err.message || 'An error occurred',
    });
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({
      status: 400,
      success: false,
      error: err.message || 'Validation error',
    });
  }

  // Duplicate key error
  if (err.code === 11000) {
    return res.status(409).json({
      status: 409,
      success: false,
      error: 'Duplicate entry. This record already exists.',
    });
  }

  // Default error
  return res.status(500).json({
    status: 500,
    success: false,
    error: err.message || 'Internal server error',
  });
};
