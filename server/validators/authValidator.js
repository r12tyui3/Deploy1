const Joi = require('joi');

// Password regex: min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const signupSchema = Joi.object({
    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'string.empty': 'Email is required',
            'any.required': 'Email is required'
        }),

    password: Joi.string()
        .min(8)
        .max(128)
        .pattern(passwordRegex)
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters long',
            'string.max': 'Password cannot exceed 128 characters',
            'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)',
            'string.empty': 'Password is required',
            'any.required': 'Password is required'
        }),

    confirmPassword: Joi.string()
        .valid(Joi.ref('password'))
        .required()
        .messages({
            'any.only': 'Passwords do not match',
            'string.empty': 'Please confirm your password',
            'any.required': 'Please confirm your password'
        }),

    fullName: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .required()
        .messages({
            'string.min': 'Name must be at least 2 characters',
            'string.max': 'Name cannot exceed 100 characters',
            'string.empty': 'Full name is required',
            'any.required': 'Full name is required'
        })
});

const loginSchema = Joi.object({
    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'string.empty': 'Email is required',
            'any.required': 'Email is required'
        }),

    password: Joi.string()
        .required()
        .messages({
            'string.empty': 'Password is required',
            'any.required': 'Password is required'
        })
});

const updateProfileSchema = Joi.object({
    email: Joi.string()
        .email({ tlds: { allow: false } })
        .messages({
            'string.email': 'Please provide a valid email address'
        }),

    fullName: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .messages({
            'string.min': 'Name must be at least 2 characters',
            'string.max': 'Name cannot exceed 100 characters'
        })
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});

const changePasswordSchema = Joi.object({
    currentPassword: Joi.string()
        .required()
        .messages({
            'string.empty': 'Current password is required',
            'any.required': 'Current password is required'
        }),

    newPassword: Joi.string()
        .min(8)
        .max(128)
        .pattern(passwordRegex)
        .required()
        .messages({
            'string.min': 'New password must be at least 8 characters long',
            'string.max': 'New password cannot exceed 128 characters',
            'string.pattern.base': 'New password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)',
            'string.empty': 'New password is required',
            'any.required': 'New password is required'
        }),

    confirmNewPassword: Joi.string()
        .valid(Joi.ref('newPassword'))
        .required()
        .messages({
            'any.only': 'New passwords do not match',
            'string.empty': 'Please confirm your new password',
            'any.required': 'Please confirm your new password'
        })
});

const updateStatusSchema = Joi.object({
    status: Joi.string()
        .valid('active', 'inactive')
        .required()
        .messages({
            'any.only': 'Status must be either active or inactive',
            'string.empty': 'Status is required',
            'any.required': 'Status is required'
        })
});

module.exports = {
    signupSchema,
    loginSchema,
    updateProfileSchema,
    changePasswordSchema,
    updateStatusSchema
};
