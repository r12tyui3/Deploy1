const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

// Test database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/user_management_test';

describe('Authentication API', () => {
    beforeAll(async () => {
        await mongoose.connect(MONGODB_URI);
    });

    afterAll(async () => {
        await User.deleteMany({ email: /test@/i });
        await mongoose.connection.close();
    });

    // Test 1: User Signup - Success
    describe('POST /api/auth/signup', () => {
        it('should create a new user with valid data', async () => {
            const res = await request(app)
                .post('/api/auth/signup')
                .send({
                    fullName: 'Test User',
                    email: `test${Date.now()}@example.com`,
                    password: 'TestPass123!',
                    passwordConfirm: 'TestPass123!'
                });

            expect(res.statusCode).toBe(201);
            expect(res.body.status).toBe('success');
            expect(res.body.data.user).toHaveProperty('email');
            expect(res.body.token).toBeDefined();
        });

        // Test 2: Signup - Email validation
        it('should reject signup with invalid email format', async () => {
            const res = await request(app)
                .post('/api/auth/signup')
                .send({
                    fullName: 'Test User',
                    email: 'invalid-email',
                    password: 'TestPass123!',
                    passwordConfirm: 'TestPass123!'
                });

            expect(res.statusCode).toBe(400);
        });

        // Test 3: Signup - Password validation
        it('should reject signup with weak password', async () => {
            const res = await request(app)
                .post('/api/auth/signup')
                .send({
                    fullName: 'Test User',
                    email: 'test2@example.com',
                    password: '123',
                    passwordConfirm: '123'
                });

            expect(res.statusCode).toBe(400);
        });
    });

    // Test 4: User Login
    describe('POST /api/auth/login', () => {
        const testEmail = `logintest${Date.now()}@example.com`;
        const testPassword = 'TestPass123!';

        beforeAll(async () => {
            await request(app)
                .post('/api/auth/signup')
                .send({
                    fullName: 'Login Test User',
                    email: testEmail,
                    password: testPassword,
                    passwordConfirm: testPassword
                });
        });

        it('should login with valid credentials', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: testEmail,
                    password: testPassword
                });

            expect(res.statusCode).toBe(200);
            expect(res.body.status).toBe('success');
            expect(res.body.token).toBeDefined();
        });

        // Test 5: Login - Invalid credentials
        it('should reject login with wrong password', async () => {
            const res = await request(app)
                .post('/api/auth/login')
                .send({
                    email: testEmail,
                    password: 'WrongPassword123!'
                });

            expect(res.statusCode).toBe(401);
        });
    });
});

// Test 6: Protected Route Access
describe('Protected Routes', () => {
    it('should reject access without authentication token', async () => {
        const res = await request(app)
            .get('/api/users/profile');

        expect(res.statusCode).toBe(401);
    });

    // Test 7: Admin Route Protection
    it('should reject non-admin access to admin routes', async () => {
        const res = await request(app)
            .get('/api/admin/users');

        expect(res.statusCode).toBe(401);
    });
});

// Test 8: Health Check
describe('Health Check', () => {
    it('should return OK status', async () => {
        const res = await request(app)
            .get('/health');

        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe('OK');
    });
});
