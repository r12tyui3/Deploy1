const jwt = require('jsonwebtoken');

/**
 * Generate JWT access token
 * @param {string} userId - User's MongoDB _id
 * @returns {string} JWT token
 */
const generateAccessToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
};

/**
 * Generate JWT refresh token (longer expiry)
 * @param {string} userId - User's MongoDB _id
 * @returns {string} JWT refresh token
 */
const generateRefreshToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
    );
};

/**
 * Create and send token response
 * @param {Object} user - User document
 * @param {number} statusCode - HTTP status code
 * @param {Object} res - Express response object
 * @param {string} message - Response message
 */
const createSendToken = (user, statusCode, res, message = 'Success') => {
    const token = generateAccessToken(user._id);

    // Cookie options for HTTP-only cookie (optional, for enhanced security)
    const cookieOptions = {
        expires: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
        ),
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    };

    // Send cookie (optional)
    res.cookie('token', token, cookieOptions);

    // Remove sensitive data from output
    const userResponse = {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        status: user.status,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt
    };

    res.status(statusCode).json({
        success: true,
        message,
        data: {
            user: userResponse,
            token
        }
    });
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    createSendToken
};
