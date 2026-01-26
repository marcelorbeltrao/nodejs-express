// Simple logger utility

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

const getTimestamp = () => {
  return new Date().toISOString();
};

const formatMessage = (level, message, color) => {
  const timestamp = getTimestamp();
  return `${color}[${timestamp}] [${level}]${colors.reset} ${message}`;
};

const info = (message, ...args) => {
  console.log(formatMessage('INFO', message, colors.blue), ...args);
};

const success = (message, ...args) => {
  console.log(formatMessage('SUCCESS', message, colors.green), ...args);
};

const warn = (message, ...args) => {
  console.warn(formatMessage('WARN', message, colors.yellow), ...args);
};

const error = (message, ...args) => {
  console.error(formatMessage('ERROR', message, colors.red), ...args);
};

const debug = (message, ...args) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(formatMessage('DEBUG', message, colors.magenta), ...args);
  }
};

const http = (method, path, statusCode) => {
  const color = statusCode >= 500 ? colors.red :
                statusCode >= 400 ? colors.yellow :
                statusCode >= 300 ? colors.cyan :
                colors.green;
  
  const message = `${method} ${path} - ${statusCode}`;
  console.log(formatMessage('HTTP', message, color));
};

module.exports = {
  info,
  success,
  warn,
  error,
  debug,
  http,
};
