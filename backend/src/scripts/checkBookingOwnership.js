const db = require('../config/database');
const User = require('../models/User');

console.log('\n=== BOOKING OWNERSHIP CHECK ===\n');

// Get all bookings
const bookings = db.prepare('SELECT * FROM bookings ORDER BY id').all();
const users = User.findAll();

console.log('All Users:');
users.forEach(user => {
  console.log(`  ID: ${user.id}, Email: ${user.email}, Name: ${user.name}`);
});

console.log('\nAll Bookings:');
bookings.forEach(booking => {
  const user = booking.user_id ? User.findById(booking.user_id) : null;
  const userEmail = user ? user.email : 'N/A (guest booking)';
  const userMatch = user ? (user.email === booking.email ? '✓ MATCH' : '✗ MISMATCH') : 'N/A';
  
  console.log(`\n  Booking ID: ${booking.id}`);
  console.log(`    Email in booking: ${booking.email}`);
  console.log(`    User ID: ${booking.user_id || 'NULL (guest)'}`);
  console.log(`    User email: ${userEmail}`);
  console.log(`    Email match: ${userMatch}`);
  console.log(`    Destination: ${booking.destination}`);
});

console.log('\n=== POTENTIAL ISSUES ===\n');

// Check for bookings with user_id but email mismatch
const issues = bookings.filter(booking => {
  if (booking.user_id) {
    const user = User.findById(booking.user_id);
    if (user && user.email !== booking.email) {
      return true;
    }
  }
  return false;
});

if (issues.length > 0) {
  console.log(`Found ${issues.length} booking(s) with user_id but email mismatch:`);
  issues.forEach(booking => {
    const user = User.findById(booking.user_id);
    console.log(`  Booking ID ${booking.id}: booking email "${booking.email}" but user email "${user.email}"`);
  });
} else {
  console.log('No email mismatches found.');
}

// Check for bookings that might be showing to wrong users
console.log('\n=== BOOKINGS BY USER ===\n');
users.forEach(user => {
  const userBookings = db.prepare('SELECT * FROM bookings WHERE user_id = ?').all(user.id);
  console.log(`User: ${user.email} (ID: ${user.id})`);
  console.log(`  Bookings with user_id: ${userBookings.length}`);
  userBookings.forEach(b => {
    console.log(`    - Booking ${b.id}: ${b.destination} (email: ${b.email})`);
  });
  
  // Also check guest bookings with this email
  const guestBookings = db.prepare('SELECT * FROM bookings WHERE user_id IS NULL AND email = ?').all(user.email);
  if (guestBookings.length > 0) {
    console.log(`  Guest bookings with this email: ${guestBookings.length}`);
    guestBookings.forEach(b => {
      console.log(`    - Booking ${b.id}: ${b.destination} (guest booking)`);
    });
  }
  console.log('');
});

console.log('=== COMPLETE ===\n');
process.exit(0);

