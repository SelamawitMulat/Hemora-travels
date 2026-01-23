const db = require('../config/database');

// Get SQL query from command line arguments
const query = process.argv.slice(2).join(' ');

if (!query) {
  console.log('Usage: npm run query-db "SELECT * FROM bookings"');
  console.log('\nAvailable tables:');
  const tables = db.pragma('table_list');
  tables.forEach(table => {
    console.log(`  - ${table.name}`);
  });
  process.exit(1);
}

try {
  const result = db.prepare(query).all();
  console.log('\n=== QUERY RESULT ===\n');
  console.log(JSON.stringify(result, null, 2));
  console.log(`\nTotal rows: ${result.length}\n`);
} catch (error) {
  console.error('Query error:', error.message);
  process.exit(1);
}

process.exit(0);

