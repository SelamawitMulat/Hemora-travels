const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(data) {
    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);
    
    const stmt = db.prepare(`
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(data.name, data.email, hashedPassword, data.role || 'customer');
    return { id: result.lastInsertRowid, name: data.name, email: data.email, role: data.role || 'customer' };
  }

  static findByEmail(email) {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?');
    return stmt.get(id);
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static findAll() {
    const stmt = db.prepare('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    return stmt.all();
  }
}

module.exports = User;

