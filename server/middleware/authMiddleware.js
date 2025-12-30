const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Middleware to protect routes - verifies JWT token
 */
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // Check for token in Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }
    // Also check for token in cookies (optional)
    else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    // Check if token exists
    if (!token) {
        return next(
            new AppError('You are not logged in. Please log in to get access.', 401)
        );
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists
        const currentUser = await User.findById(decoded.id);
        if (!currentUser) {
            return next(
                new AppError('The user belonging to this token no longer exists.', 401)
            );
        }

        // Check if user is active
        if (currentUser.status !== 'active') {
            return next(
                new AppError('Your account has been deactivated. Please contact admin.', 403)
            );
        }

        // Check if user changed password after token was issued
        if (currentUser.changedPasswordAfter(decoded.iat)) {
            return next(
                new AppError('Password was recently changed. Please log in again.', 401)
            );
        }

        // Grant access to protected route
        req.user = currentUser;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return next(new AppError('Invalid token. Please log in again.', 401));
        }
        if (error.name === 'TokenExpiredError') {
            return next(new AppError('Your session has expired. Please log in again.', 401));
        }
        return next(error);
    }
});

/**
 * Middleware to restrict access to specific roles
 * @param {...string} roles - Allowed roles
 */
const restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(
                new AppError('You do not have permission to perform this action.', 403)
            );
        }
        next();
    };
};

/**
 * Middleware to check if user is admin
 */
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return next(
            new AppError('This action is restricted to administrators only.', 403)
        );
    }
    next();
};

/**
 * Middleware to check if user is accessing their own resource
 */
const isOwner = (req, res, next) => {
    const resourceId = req.params.id || req.params.userId;

    if (req.user.role !== 'admin' && req.user._id.toString() !== resourceId) {
        return next(
            new AppError('You can only access your own resources.', 403)
        );
    }
    next();
};

/**
 * Optional auth - attaches user to request if token is valid, but doesn't require it
 */
const optionalAuth = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const currentUser = await User.findById(decoded.id);

        if (currentUser && currentUser.status === 'active') {
            req.user = currentUser;
        }
    } catch (error) {
        // Token invalid or expired, continue without user
    }

    next();
});

module.exports = {
    protect,
    restrictTo,
    isAdmin,
    isOwner,
    optionalAuth
};
