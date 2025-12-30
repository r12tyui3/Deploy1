/**
 * Async handler wrapper to eliminate try-catch blocks in controllers
 * Catches any errors and passes them to the next middleware (error handler)
 * 
 * @param {Function} fn - Async controller function
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

module.exports = asyncHandler;
