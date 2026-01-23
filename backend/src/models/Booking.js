const db = require('../config/database');

class Booking {
  static create(data, userId = null) {
    const stmt = db.prepare(`
      INSERT INTO bookings (
        user_id, full_name, email, phone, category, destination,
        departure_date, return_date, travelers, travel_class,
        payment, special_requests
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      userId,
      data['full-name'] || data.full_name,
      data.email,
      data.phone,
      data.category,
      data.destination,
      data['departure-date'] || data.departure_date,
      data['return-date'] || data.return_date || null,
      data.travelers,
      data['travel-class'] || data.travel_class,
      data.payment,
      data['special-requests'] || data.special_requests || null
    );
    return { id: result.lastInsertRowid, ...data };
  }

  static findByUserId(userId) {
    // Only return bookings where user_id matches exactly
    const stmt = db.prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC');
    return stmt.all(userId);
  }

  static findByUserEmail(email) {
    // For guest bookings (user_id is null), filter by email
    const stmt = db.prepare('SELECT * FROM bookings WHERE user_id IS NULL AND email = ? ORDER BY created_at DESC');
    return stmt.all(email);
  }

  static updateStatus(id, status) {
    const stmt = db.prepare('UPDATE bookings SET status = ? WHERE id = ?');
    return stmt.run(status, id);
  }

  static findAll() {
    const stmt = db.prepare('SELECT * FROM bookings ORDER BY created_at DESC');
    return stmt.all();
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM bookings WHERE id = ?');
    return stmt.get(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM bookings WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = Booking;

