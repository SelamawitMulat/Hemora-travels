const Contact = require('../models/Contact');
const logger = require('../utils/logger');

function handleContacts(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'GET') {
    try {
      const contacts = Contact.findAll();
      logger.info('Fetched all contacts', { count: contacts.length });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: contacts }));
    } catch (error) {
      logger.error('Error fetching contacts', { error: error.message, stack: error.stack });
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
        if (!data.name || !data.email || !data.message) {
          logger.warn('Contact form submission with missing fields', { data });
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Missing required fields' }));
          return;
        }

        const contact = Contact.create(data);
        logger.success('Contact form submitted', { contactId: contact.id, email: data.email });
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, data: contact }));
      } catch (error) {
        logger.error('Error creating contact', { error: error.message, stack: error.stack });
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: error.message }));
      }
    });
    return;
  }

  // DELETE /api/contacts/:id
  if (req.method === 'DELETE' && req.url.match(/^\/api\/contacts\/(\d+)$/)) {
    const match = req.url.match(/^\/api\/contacts\/(\d+)$/);
    const id = parseInt(match[1]);
    
    try {
      Contact.delete(id);
      logger.info('Contact deleted', { contactId: id });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: 'Contact deleted' }));
    } catch (error) {
      logger.error('Error deleting contact', { contactId: id, error: error.message });
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: error.message }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: false, error: 'Not found' }));
}

module.exports = handleContacts;

