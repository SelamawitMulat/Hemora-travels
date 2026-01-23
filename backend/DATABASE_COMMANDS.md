# SQLite Database CLI Commands

## Quick Commands (Node.js one-liners)

### View all tables
```bash
node -e "const db=require('./src/config/database'); console.log(db.prepare('SELECT name FROM sqlite_master WHERE type=\"table\"').all().map(r=>r.name).join('\n'))"
```

### View table structure
```bash
# For bookings table
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.pragma('table_info(bookings)'),null,2))"

# For users table
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.pragma('table_info(users)'),null,2))"

# For contacts table
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.pragma('table_info(contacts)'),null,2))"
```

### View all data from a table
```bash
# View all bookings
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT * FROM bookings').all(),null,2))"

# View all users
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT * FROM users').all(),null,2))"

# View all contacts
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT * FROM contacts').all(),null,2))"
```

### Count rows
```bash
# Count bookings
node -e "const db=require('./src/config/database'); console.log('Bookings:', db.prepare('SELECT COUNT(*) as count FROM bookings').get().count)"

# Count users
node -e "const db=require('./src/config/database'); console.log('Users:', db.prepare('SELECT COUNT(*) as count FROM users').get().count)"

# Count contacts
node -e "const db=require('./src/config/database'); console.log('Contacts:', db.prepare('SELECT COUNT(*) as count FROM contacts').get().count)"
```

### Custom queries
```bash
# Get bookings with user info (if user_id exists)
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT b.*, u.name as user_name, u.email as user_email FROM bookings b LEFT JOIN users u ON b.user_id = u.id').all(),null,2))"

# Get admin users only
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT id, name, email, role FROM users WHERE role=\"admin\"').all(),null,2))"

# Get recent bookings
node -e "const db=require('./src/config/database'); console.log(JSON.stringify(db.prepare('SELECT * FROM bookings ORDER BY created_at DESC LIMIT 5').all(),null,2))"
```

## SQLite CLI Commands (if SQLite is installed)

### Open database
```bash
cd database
sqlite3 data.sqlite
```

### Inside SQLite CLI:

```sql
-- List all tables
.tables

-- Show table structure
.schema bookings
.schema users
.schema contacts

-- View all data
SELECT * FROM bookings;
SELECT * FROM users;
SELECT * FROM contacts;

-- Count rows
SELECT COUNT(*) FROM bookings;
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM contacts;

-- View with formatting
.mode column
.headers on
SELECT * FROM bookings;

-- View specific columns
SELECT id, full_name, email, destination FROM bookings;

-- Exit
.quit
```

## One-liner SQLite commands (without opening CLI)

```bash
# List tables
sqlite3 database/data.sqlite ".tables"

# Show schema
sqlite3 database/data.sqlite ".schema bookings"

# View data
sqlite3 database/data.sqlite "SELECT * FROM bookings;"

# View with headers
sqlite3 database/data.sqlite -header -column "SELECT * FROM bookings;"

# Count rows
sqlite3 database/data.sqlite "SELECT COUNT(*) FROM bookings;"
```

