const logger = require('../utils/logger');
const { AppError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Log error
  if (statusCode >= 500) {
    logger.error(`${err.message}`, err.stack);
  } else {
    logger.warn(`${err.message}`);
  }

  // Operational errors (known errors)
  if (err instanceof AppError && err.isOperational) {
    const response = {
      success: false,
      message,
      timestamp: new Date().toISOString(),
    };

    if (err.errors) {
      response.errors = err.errors;
    }

    if (process.env.NODE_ENV === 'development') {
      response.stack = err.stack;
    }

    return res.status(statusCode).json(response);
  }

  // Programming or unknown errors
  if (process.env.NODE_ENV === 'development') {
    return res.status(statusCode).json({
      success: false,
      message,
      error: err,
      stack: err.stack,
      timestamp: new Date().toISOString(),
    });
  }

  // Production: don't leak error details
  return res.status(500).json({
    success: false,
    message: 'Something went wrong',
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
