/**
 * Custom error class for operational errors
 * Extends the built-in Error class with additional properties
 */
class AppError extends Error {
    /**
     * Create an AppError
     * @param {string} message - Error message
     * @param {number} statusCode - HTTP status code
     * @param {Array} details - Additional error details (for validation errors)
     */
    constructor(message, statusCode, details = []) {
        super(message);

        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true; // Distinguishes operational errors from programming errors
        this.details = details;
        this.code = this.getErrorCode(statusCode);

        // Capture stack trace (excluding constructor call from it)
        Error.captureStackTrace(this, this.constructor);
    }

    /**
     * Get a standardized error code based on status code
     * @param {number} statusCode - HTTP status code
     * @returns {string} Error code
     */
    getErrorCode(statusCode) {
        const errorCodes = {
            400: 'BAD_REQUEST',
            401: 'UNAUTHORIZED',
            403: 'FORBIDDEN',
            404: 'NOT_FOUND',
            409: 'CONFLICT',
            422: 'UNPROCESSABLE_ENTITY',
            429: 'TOO_MANY_REQUESTS',
            500: 'INTERNAL_SERVER_ERROR'
        };

        return errorCodes[statusCode] || 'ERROR';
    }
}

module.exports = AppError;
