const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Get user profile
 * @route   GET /api/users/profile
 * @access  Protected
 */
const getProfile = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.user._id);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    res.status(200).json({
        success: true,
        message: 'Profile retrieved successfully',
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
 * @desc    Update user profile (name/email)
 * @route   PUT /api/users/profile
 * @access  Protected
 */
const updateProfile = asyncHandler(async (req, res, next) => {
    const { email, fullName } = req.body;
    const userId = req.user._id;

    // If email is being changed, check if it's already taken
    if (email && email.toLowerCase() !== req.user.email) {
        const existingUser = await User.findOne({
            email: email.toLowerCase(),
            _id: { $ne: userId }
        });

        if (existingUser) {
            return next(new AppError('Email already in use by another account', 400));
        }
    }

    // Build update object
    const updateData = {};
    if (email) updateData.email = email.toLowerCase();
    if (fullName) updateData.fullName = fullName;

    // Update user
    const user = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
            new: true, // Return updated document
            runValidators: true // Run schema validators
        }
    );

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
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
 * @desc    Change user password
 * @route   PUT /api/users/change-password
 * @access  Protected
 */
const changePassword = asyncHandler(async (req, res, next) => {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user._id;

    // Get user with password field
    const user = await User.findById(userId).select('+password');

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    // Verify current password
    const isPasswordCorrect = await user.comparePassword(currentPassword);
    if (!isPasswordCorrect) {
        return next(new AppError('Current password is incorrect', 401));
    }

    // Check if new password is same as current
    const isSamePassword = await user.comparePassword(newPassword);
    if (isSamePassword) {
        return next(new AppError('New password must be different from current password', 400));
    }

    // Update password (will be hashed by pre-save hook)
    user.password = newPassword;
    await user.save();

    res.status(200).json({
        success: true,
        message: 'Password changed successfully. Please login with your new password.',
        data: null
    });
});

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};
