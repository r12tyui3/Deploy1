const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                'Please provide a valid email address'
            ],
            index: true
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [8, 'Password must be at least 8 characters'],
            select: false // Don't include password in queries by default
        },
        fullName: {
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [100, 'Name cannot exceed 100 characters']
        },
        role: {
            type: String,
            enum: {
                values: ['admin', 'user'],
                message: 'Role must be either admin or user'
            },
            default: 'user'
        },
        status: {
            type: String,
            enum: {
                values: ['active', 'inactive'],
                message: 'Status must be either active or inactive'
            },
            default: 'active'
        },
        lastLogin: {
            type: Date,
            default: null
        },
        passwordChangedAt: {
            type: Date
        },
        refreshToken: {
            type: String,
            select: false
        }
    },
    {
        timestamps: true, // Adds createdAt and updatedAt
        toJSON: {
            virtuals: true,
            transform: function (doc, ret) {
                delete ret.password;
                delete ret.refreshToken;
                delete ret.__v;
                return ret;
            }
        },
        toObject: {
            virtuals: true
        }
    }
);

// Index for faster queries
userSchema.index({ email: 1, status: 1 });
userSchema.index({ role: 1, status: 1 });

// Pre-save middleware to hash password
userSchema.pre('save', async function (next) {
    // Only hash if password is modified
    if (!this.isModified('password')) return next();

    try {
        // Generate salt and hash password
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);

        // Update passwordChangedAt for password changes (not new users)
        if (!this.isNew) {
            this.passwordChangedAt = Date.now() - 1000; // Subtract 1 second to ensure token is created after
        }

        next();
    } catch (error) {
        next(error);
    }
});

// Instance method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Instance method to check if password was changed after token was issued
userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
    if (this.passwordChangedAt) {
        const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
        return JWTTimestamp < changedTimestamp;
    }
    return false;
};

// Static method to find active user by email
userSchema.statics.findActiveByEmail = function (email) {
    return this.findOne({ email, status: 'active' }).select('+password');
};

// Virtual for formatted name
userSchema.virtual('displayName').get(function () {
    return this.fullName.split(' ')[0];
});

const User = mongoose.model('User', userSchema);

module.exports = User;
