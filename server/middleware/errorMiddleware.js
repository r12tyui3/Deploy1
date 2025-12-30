const AppError = require('../utils/AppError');

/**
 * Handle MongoDB CastError (invalid ObjectId)
 */
const handleCastErrorDB = (err) => {
    const message = `Invalid ${err.path}: ${err.value}`;
    return new AppError(message, 400);
};

/**
 * Handle MongoDB duplicate key error
 */
const handleDuplicateFieldsDB = (err) => {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `${field} "${value}" already exists. Please use another value.`;
    return new AppError(message, 400);
};

/**
 * Handle Mongoose validation error
 */
const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map((el) => ({
        field: el.path,
        message: el.message
    }));
    return new AppError('Validation Error', 400, errors);
};

/**
 * Handle JWT invalid token error
 */
const handleJWTError = () => {
    return new AppError('Invalid token. Please log in again.', 401);
};

/**
 * Handle JWT expired error
 */
const handleJWTExpiredError = () => {
    return new AppError('Your session has expired. Please log in again.', 401);
};

/**
 * Send error response in development environment
 */
const sendErrorDev = (err, res) => {
    res.status(err.statusCode).json({
        success: false,
        status: err.status,
        message: err.message,
        error: {
            code: err.code || 'INTERNAL_ERROR',
            details: err.details || [],
            stack: err.stack,
            raw: err
        }
    });
};

/**
 * Send error response in production environment
 */
const sendErrorProd = (err, res) => {
    // Operational, trusted error: send message to client
    if (err.isOperational) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
            error: {
                code: err.code || 'ERROR',
                details: err.details || []
            }
        });
    } else {
        // Programming or unknown error: don't leak details
        console.error('ERROR 💥', err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong. Please try again later.',
            error: {
                code: 'INTERNAL_ERROR',
                details: []
            }
        });
    }
};

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        sendErrorDev(err, res);
    } else {
        let error = { ...err, message: err.message };

        // Handle specific error types
        if (err.name === 'CastError') error = handleCastErrorDB(err);
        if (err.code === 11000) error = handleDuplicateFieldsDB(err);
        if (err.name === 'ValidationError') error = handleValidationErrorDB(err);
        if (err.name === 'JsonWebTokenError') error = handleJWTError();
        if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

        sendErrorProd(error, res);
    }
};

/**
 * Handle 404 - Route not found
 */
const notFound = (req, res, next) => {
    next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
};

module.exports = {
    errorHandler,
    notFound
};
