const db = require('../config/database');

try {
  console.log('\n=== DATABASE TABLES ===\n');

  // Get all table names - SQLite doesn't have table_list, use sqlite_master instead
  const tablesResult = db.prepare(`
    SELECT name FROM sqlite_master 
    WHERE type='table' AND name NOT LIKE 'sqlite_%'
    ORDER BY name
  `).all();
  
  const tableNames = tablesResult.map(row => row.name);
  
  if (tableNames.length === 0) {
    console.log('No tables found in database.');
    process.exit(0);
  }
  
  console.log('Available tables:');
  tableNames.forEach(name => {
    console.log(`  - ${name}`);
  });

  console.log('\n=== TABLE STRUCTURES ===\n');

  // Show structure of each table
  tableNames.forEach(tableName => {
    console.log(`\n📋 Table: ${tableName}`);
    console.log('─'.repeat(50));
    
    const columns = db.pragma(`table_info(${tableName})`);
    if (columns.length === 0) {
      console.log('  (Table structure not found)');
    } else {
      console.log('Columns:');
      columns.forEach(col => {
        const nullable = col.notnull === 0 ? 'NULL' : 'NOT NULL';
        const pk = col.pk === 1 ? ' (PRIMARY KEY)' : '';
        const defaultVal = col.dflt_value ? ` DEFAULT ${col.dflt_value}` : '';
        console.log(`  • ${col.name} (${col.type}) ${nullable}${defaultVal}${pk}`);
      });
      
      // Get row count
      const count = db.prepare(`SELECT COUNT(*) as count FROM ${tableName}`).get();
      console.log(`\n  Total rows: ${count.count}`);
    }
  });

  console.log('\n=== SAMPLE DATA ===\n');

  // Show sample data from each table
  tableNames.forEach(tableName => {
    try {
      const count = db.prepare(`SELECT COUNT(*) as count FROM ${tableName}`).get();
      if (count.count > 0) {
        console.log(`\n📊 Sample data from ${tableName} (showing first 3 rows):`);
        console.log('─'.repeat(50));
        const rows = db.prepare(`SELECT * FROM ${tableName} LIMIT 3`).all();
        console.log(JSON.stringify(rows, null, 2));
      } else {
        console.log(`\n📊 ${tableName}: No data`);
      }
    } catch (error) {
      console.log(`\n📊 ${tableName}: Error reading data - ${error.message}`);
    }
  });

  console.log('\n=== COMPLETE ===\n');
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

process.exit(0);

