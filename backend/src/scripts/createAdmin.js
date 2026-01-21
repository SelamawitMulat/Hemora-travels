const User = require('../models/User');
require('../config/database');

async function createAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = User.findByEmail('admin@hemoratravels.com');
    if (existingAdmin) {
      console.log('Admin user already exists!');
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@hemoratravels.com',
      password: 'admin123', // Change this in production!
      role: 'admin'
    });

    console.log('Admin user created successfully!');
    console.log('Email: admin@hemoratravels.com');
    console.log('Password: admin123');
    console.log('⚠️  Please change the password after first login!');
  } catch (error) {
    console.error('Error creating admin:', error);
  }
  process.exit(0);
}

createAdmin();

