const db = require('../config/database');

class Contact {
  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO contacts (name, email, message)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(data.name, data.email, data.message);
    return { id: result.lastInsertRowid, ...data };
  }

  static findAll() {
    const stmt = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC');
    return stmt.all();
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM contacts WHERE id = ?');
    return stmt.get(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM contacts WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = Contact;

