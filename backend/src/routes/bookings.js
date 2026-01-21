const Booking = require('../models/Booking');
const { verifyToken } = require('./auth');

function handleBookings(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'GET') {
    try {
      const bookings = Booking.findAll();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: bookings }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        
        // Validate required fields
        const required = ['full-name', 'email', 'phone', 'category', 'destination', 'departure-date', 'travelers', 'travel-class', 'payment'];
        const missing = required.filter(field => !data[field]);
        
        if (missing.length > 0) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: `Missing required fields: ${missing.join(', ')}` }));
          return;
        }

        // Get user ID from token if available
        const decoded = verifyToken(req);
        const userId = decoded ? decoded.id : null;

        const booking = Booking.create(data, userId);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, data: booking }));
      } catch (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: error.message }));
      }
    });
    return;
  }

  // GET /api/bookings/my - Get user's own bookings
  if (req.method === 'GET' && req.url === '/api/bookings/my') {
    const decoded = verifyToken(req);
    if (!decoded) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Unauthorized' }));
      return;
    }

    try {
      const bookings = Booking.findByUserId(decoded.id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: bookings }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }

  // PUT /api/bookings/:id/status - Update booking status (admin only)
  if (req.method === 'PUT' && req.url.match(/^\/api\/bookings\/(\d+)\/status$/)) {
    const decoded = verifyToken(req);
    if (!decoded || decoded.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Forbidden - Admin only' }));
      return;
    }

    const match = req.url.match(/^\/api\/bookings\/(\d+)\/status$/);
    const id = parseInt(match[1]);
    
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        Booking.updateStatus(id, data.status);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Status updated' }));
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: error.message }));
      }
    });
    return;
  }

  // DELETE /api/bookings/:id
  if (req.method === 'DELETE' && req.url.match(/^\/api\/bookings\/(\d+)$/)) {
    const match = req.url.match(/^\/api\/bookings\/(\d+)$/);
    const id = parseInt(match[1]);
    
    try {
      Booking.delete(id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: 'Booking deleted' }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, error: 'Not found' }));
}

module.exports = handleBookings;

