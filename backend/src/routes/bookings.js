const Booking = require('../models/Booking');
const { verifyToken } = require('./auth');
const logger = require('../utils/logger');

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

  // GET /api/bookings/my - Get user's own bookings (must check BEFORE general GET)
  if (req.method === 'GET' && req.url === '/api/bookings/my') {
    const decoded = verifyToken(req);
    if (!decoded) {
      logger.warn('Unauthorized attempt to access user bookings');
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'Unauthorized' }));
      return;
    }

    try {
      // Verify the user exists and get their email for additional validation
      const User = require('../models/User');
      const user = User.findById(decoded.id);
      
      if (!user) {
        logger.warn('Token user not found in database', { userId: decoded.id });
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Invalid user' }));
        return;
      }

      // Fetch bookings by user_id (logged-in user bookings)
      const loggedInBookings = Booking.findByUserId(decoded.id);
      
      // Also fetch guest bookings made with this user's email (before they registered)
      const guestBookings = Booking.findByUserEmail(user.email);
      
      // Combine both, ensuring no duplicates
      const allBookings = [...loggedInBookings];
      const guestBookingIds = new Set(loggedInBookings.map(b => b.id));
      guestBookings.forEach(booking => {
        if (!guestBookingIds.has(booking.id)) {
          allBookings.push(booking);
        }
      });
      
      // Final safety check: ensure all bookings belong to this user
      const filteredBookings = allBookings.filter(booking => {
        // Must have matching user_id OR be a guest booking with matching email
        const hasMatchingUserId = booking.user_id === decoded.id;
        const isGuestBookingWithMatchingEmail = booking.user_id === null && booking.email === user.email;
        
        if (!hasMatchingUserId && !isGuestBookingWithMatchingEmail) {
          logger.warn('Booking filtered out - does not belong to user', { 
            bookingId: booking.id, 
            bookingUserId: booking.user_id, 
            bookingEmail: booking.email,
            tokenUserId: decoded.id,
            userEmail: user.email
          });
          return false;
        }
        return true;
      });
      
      logger.info('User bookings fetched', { 
        userId: decoded.id, 
        userEmail: user.email,
        loggedInBookings: loggedInBookings.length,
        guestBookings: guestBookings.length,
        totalBookings: filteredBookings.length
      });
      
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: filteredBookings }));
    } catch (error) {
      logger.error('Error fetching user bookings', { userId: decoded.id, error: error.message });
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }

  // GET /api/bookings - Get all bookings (admin only, but checking here for now)
  if (req.method === 'GET') {
    try {
      const bookings = Booking.findAll();
      logger.info('Fetched all bookings', { count: bookings.length });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: bookings }));
    } catch (error) {
      logger.error('Error fetching bookings', { error: error.message, stack: error.stack });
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
        let userId = null;
        
        if (decoded) {
          // Verify the user exists
          const User = require('../models/User');
          const user = User.findById(decoded.id);
          
          if (user) {
            userId = decoded.id;
            // If user is logged in, verify email matches (security check)
            if (data.email && data.email.toLowerCase() !== user.email.toLowerCase()) {
              logger.warn('Booking email mismatch with logged-in user', { 
                bookingEmail: data.email, 
                userEmail: user.email,
                userId: decoded.id 
              });
              // Still allow it, but log the mismatch (user might be booking for someone else)
            }
          } else {
            logger.warn('Token user not found, creating guest booking', { userId: decoded.id });
          }
        }

        const booking = Booking.create(data, userId);
        logger.success('Booking created', { 
          bookingId: booking.id, 
          userId: userId || 'guest',
          destination: data.destination,
          category: data.category
        });
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, data: booking }));
      } catch (error) {
        logger.error('Error creating booking', { error: error.message, stack: error.stack });
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: error.message }));
      }
    });
    return;
  }

  // PUT /api/bookings/:id/status - Update booking status (admin only)
  if (req.method === 'PUT' && req.url.match(/^\/api\/bookings\/(\d+)\/status$/)) {
    const decoded = verifyToken(req);
    if (!decoded || decoded.role !== 'admin') {
      logger.warn('Unauthorized attempt to update booking status', { userId: decoded?.id, role: decoded?.role });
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
        logger.success('Booking status updated', { bookingId: id, newStatus: data.status, adminId: decoded.id });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Status updated' }));
      } catch (error) {
        logger.error('Error updating booking status', { bookingId: id, error: error.message });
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

