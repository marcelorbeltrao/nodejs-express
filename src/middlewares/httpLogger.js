const logger = require('../utils/logger');

const httpLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const { method, originalUrl } = req;
    const { statusCode } = res;

    logger.http(method, originalUrl, statusCode);
    
    if (process.env.NODE_ENV === 'development') {
      logger.debug(`Request completed in ${duration}ms`);
    }
  });

  next();
};

module.exports = httpLogger;
