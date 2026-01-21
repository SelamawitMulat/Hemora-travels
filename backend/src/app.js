const http = require('http');
const url = require('url');
const handleContacts = require('./routes/contacts');
const handleBookings = require('./routes/bookings');
const { handleAuth } = require('./routes/auth');

// Initialize database
require('./config/database');

const PORT = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Route handling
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
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = server;

