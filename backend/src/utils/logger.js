/**
 * Simple logging utility for the backend
 * Provides colored console output for different log levels
 */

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

function getTimestamp() {
  return new Date().toISOString();
}

function formatMessage(level, message, data = null) {
  const timestamp = getTimestamp();
  const levelUpper = level.toUpperCase().padEnd(5);
  
  let color = colors.reset;
  switch (level) {
    case 'error':
      color = colors.red;
      break;
    case 'warn':
      color = colors.yellow;
      break;
    case 'info':
      color = colors.blue;
      break;
    case 'success':
      color = colors.green;
      break;
    case 'debug':
      color = colors.cyan;
      break;
    default:
      color = colors.reset;
  }

  let logMessage = `${colors.bright}[${timestamp}]${colors.reset} ${color}${levelUpper}${colors.reset} ${message}`;
  
  if (data) {
    logMessage += ` ${colors.cyan}${JSON.stringify(data, null, 2)}${colors.reset}`;
  }
  
  return logMessage;
}

const logger = {
  error(message, data = null) {
    console.error(formatMessage('error', message, data));
  },

  warn(message, data = null) {
    console.warn(formatMessage('warn', message, data));
  },

  info(message, data = null) {
    console.log(formatMessage('info', message, data));
  },

  success(message, data = null) {
    console.log(formatMessage('success', message, data));
  },

  debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      console.log(formatMessage('debug', message, data));
    }
  },

  // Request logger
  request(req, res, responseTime = null) {
    const method = req.method;
    const url = req.url;
    const statusCode = res.statusCode || 200;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'Unknown';

    let statusColor = colors.green;
    if (statusCode >= 500) statusColor = colors.red;
    else if (statusCode >= 400) statusColor = colors.yellow;
    else if (statusCode >= 300) statusColor = colors.cyan;

    const timestamp = getTimestamp();
    let logMessage = `${colors.bright}[${timestamp}]${colors.reset} `;
    logMessage += `${colors.blue}${method}${colors.reset} ${url} `;
    logMessage += `${statusColor}${statusCode}${colors.reset}`;
    
    if (responseTime !== null) {
      logMessage += ` ${colors.magenta}${responseTime}ms${colors.reset}`;
    }
    
    logMessage += ` ${colors.cyan}${ip}${colors.reset}`;
    
    console.log(logMessage);
  },
};

module.exports = logger;

