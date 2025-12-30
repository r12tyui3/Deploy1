const AppError = require('../utils/AppError');

/**
 * Middleware factory for request validation using Joi schemas
 * @param {Object} schema - Joi validation schema
 * @param {string} source - Request property to validate ('body', 'query', 'params')
 */
const validate = (schema, source = 'body') => {
    return (req, res, next) => {
        const dataToValidate = req[source];

        const { error, value } = schema.validate(dataToValidate, {
            abortEarly: false, // Collect all errors, not just the first
            stripUnknown: true, // Remove unknown fields
            errors: {
                wrap: {
                    label: false // Remove quotes around field names in error messages
                }
            }
        });

        if (error) {
            const errorMessages = error.details.map((detail) => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return next(new AppError('Validation Error', 400, errorMessages));
        }

        // Replace request data with validated and sanitized data
        req[source] = value;
        next();
    };
};

/**
 * Middleware to validate MongoDB ObjectId
 */
const validateObjectId = (paramName = 'id') => {
    return (req, res, next) => {
        const id = req.params[paramName];
        const objectIdRegex = /^[0-9a-fA-F]{24}$/;

        if (!objectIdRegex.test(id)) {
            return next(new AppError(`Invalid ${paramName} format`, 400));
        }

        next();
    };
};

/**
 * Middleware to sanitize query parameters for pagination
 */
const sanitizePagination = (req, res, next) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;

    // Ensure reasonable limits
    req.pagination = {
        page: Math.max(1, page),
        limit: Math.min(Math.max(1, limit), 100), // Max 100 items per page
        skip: (Math.max(1, page) - 1) * Math.min(Math.max(1, limit), 100)
    };

    next();
};

module.exports = {
    validate,
    validateObjectId,
    sanitizePagination
};
