const Database = require('better-sqlite3');
const path = require('path');

// Create database file in backend directory
const dbPath = path.join(__dirname, '../../database/data.sqlite');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'customer',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    category TEXT NOT NULL,
    destination TEXT NOT NULL,
    departure_date TEXT NOT NULL,
    return_date TEXT,
    travelers INTEGER NOT NULL,
    travel_class TEXT NOT NULL,
    payment TEXT NOT NULL,
    special_requests TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Migration: Add missing columns to bookings table if they don't exist
try {
  const tableInfo = db.pragma('table_info(bookings)');
  const columnNames = tableInfo.map(col => col.name);
  
  // Add user_id column if missing
  if (!columnNames.includes('user_id')) {
    console.log('Migrating: Adding user_id column to bookings table...');
    db.exec('ALTER TABLE bookings ADD COLUMN user_id INTEGER');
    console.log('Migration completed: user_id column added');
  }
  
  // Add status column if missing
  if (!columnNames.includes('status')) {
    console.log('Migrating: Adding status column to bookings table...');
    db.exec("ALTER TABLE bookings ADD COLUMN status TEXT DEFAULT 'pending'");
    // Update existing bookings to have 'pending' status
    db.exec("UPDATE bookings SET status = 'pending' WHERE status IS NULL");
    console.log('Migration completed: status column added');
  }
} catch (error) {
  console.error('Migration error:', error.message);
}

console.log('Database initialized successfully');

module.exports = db;

