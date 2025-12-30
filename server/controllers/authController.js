const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { createSendToken } = require('../utils/generateToken');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/signup
 * @access  Public
 */
const signup = asyncHandler(async (req, res, next) => {
    const { email, password, fullName } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
        return next(new AppError('Email already registered. Please login instead.', 400));
    }

    // Create new user (default role: 'user', default status: 'active')
    const user = await User.create({
        email: email.toLowerCase(),
        password,
        fullName
    });

    // Update lastLogin
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    // Generate token and send response
    createSendToken(user, 201, res, 'Account created successfully');
});

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;

    // Find user by email (include password field for comparison)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // Check if user exists and password is correct
    if (!user || !(await user.comparePassword(password))) {
        return next(new AppError('Invalid email or password', 401));
    }

    // Check if account is active
    if (user.status !== 'active') {
        return next(new AppError('Your account has been deactivated. Please contact support.', 403));
    }

    // Update lastLogin
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    // Generate token and send response
    createSendToken(user, 200, res, 'Login successful');
});

/**
 * @desc    Logout user
 * @route   POST /api/auth/logout
 * @access  Protected
 */
const logout = asyncHandler(async (req, res, next) => {
    // Clear the cookie
    res.cookie('token', 'loggedout', {
        expires: new Date(Date.now() + 10 * 1000), // 10 seconds
        httpOnly: true
    });

    res.status(200).json({
        success: true,
        message: 'Logged out successfully',
        data: null
    });
});

/**
 * @desc    Get current logged in user
 * @route   GET /api/auth/me
 * @access  Protected
 */
const getMe = asyncHandler(async (req, res, next) => {
    // User is already attached to req by protect middleware
    const user = await User.findById(req.user._id);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: {
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName,
                role: user.role,
                status: user.status,
                lastLogin: user.lastLogin,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        }
    });
});

/**
 * @desc    Refresh access token (optional feature)
 * @route   POST /api/auth/refresh-token
 * @access  Public (with refresh token)
 */
const refreshToken = asyncHandler(async (req, res, next) => {
    // This is a placeholder for refresh token logic
    // In a production app, you'd validate the refresh token and issue a new access token
    return next(new AppError('Refresh token functionality not implemented', 501));
});

module.exports = {
    signup,
    login,
    logout,
    getMe,
    refreshToken
};
