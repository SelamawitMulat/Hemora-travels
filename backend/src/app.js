const http = require('http');
const handleContacts = require('./routes/contacts');
const handleBookings = require('./routes/bookings');
const { handleAuth } = require('./routes/auth');
const logger = require('./utils/logger');

// Initialize database
require('./config/database');

const PORT = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  // Track request start time
  const startTime = Date.now();
  
  // Use WHATWG URL API instead of deprecated url.parse()
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  // Override res.end to log response
  const originalEnd = res.end;
  res.end = function(...args) {
    const responseTime = Date.now() - startTime;
    logger.request(req, res, responseTime);
    originalEnd.apply(res, args);
  };

  // Route handling
  try {
    if (pathname.startsWith('/api/auth')) {
      handleAuth(req, res);
    } else if (pathname.startsWith('/api/contacts')) {
      handleContacts(req, res);
    } else if (pathname.startsWith('/api/bookings')) {
      handleBookings(req, res);
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Route not found' }));
    }
  } catch (error) {
    logger.error('Unhandled error in request handler', { error: error.message, stack: error.stack });
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Internal server error' }));
    }
  }
});

server.listen(PORT, () => {
  logger.success(`Server running on http://localhost:${PORT}`);
  logger.info('Environment:', { NODE_ENV: process.env.NODE_ENV || 'development' });
});

module.exports = server;

