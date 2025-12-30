require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const connectDB = require('../config/database');

const seedUsers = [
    {
        email: 'admin@purplemerit.com',
        password: 'Admin@123',
        fullName: 'System Administrator',
        role: 'admin',
        status: 'active'
    },
    {
        email: 'john.doe@example.com',
        password: 'User@123',
        fullName: 'John Doe',
        role: 'user',
        status: 'active'
    },
    {
        email: 'jane.smith@example.com',
        password: 'User@123',
        fullName: 'Jane Smith',
        role: 'user',
        status: 'active'
    },
    {
        email: 'bob.wilson@example.com',
        password: 'User@123',
        fullName: 'Bob Wilson',
        role: 'user',
        status: 'inactive'
    },
    {
        email: 'alice.johnson@example.com',
        password: 'User@123',
        fullName: 'Alice Johnson',
        role: 'user',
        status: 'active'
    }
];

const seedDatabase = async () => {
    try {
        // Connect to database
        await connectDB();

        // Clear existing users
        await User.deleteMany({});
        console.log('🗑️  Cleared existing users');

        // Create seed users (password will be hashed by pre-save hook)
        const createdUsers = await User.create(seedUsers);

        console.log('✅ Database seeded successfully!');
        console.log(`📊 Created ${createdUsers.length} users:\n`);

        createdUsers.forEach((user, index) => {
            console.log(`   ${index + 1}. ${user.fullName}`);
            console.log(`      Email: ${user.email}`);
            console.log(`      Role: ${user.role}`);
            console.log(`      Status: ${user.status}`);
            console.log(`      Password: ${seedUsers[index].password}`);
            console.log('');
        });

        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Admin Login Credentials:');
        console.log('  Email: admin@purplemerit.com');
        console.log('  Password: Admin@123');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        process.exit(1);
    }
};

seedDatabase();
