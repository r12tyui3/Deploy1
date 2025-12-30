const User = require('../models/User');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Get all users with pagination
 * @route   GET /api/admin/users
 * @access  Admin
 */
const getAllUsers = asyncHandler(async (req, res, next) => {
    const { page, limit, skip } = req.pagination;

    // Build query with optional filters
    const filter = {};

    // Filter by role if provided
    if (req.query.role && ['admin', 'user'].includes(req.query.role)) {
        filter.role = req.query.role;
    }

    // Filter by status if provided
    if (req.query.status && ['active', 'inactive'].includes(req.query.status)) {
        filter.status = req.query.status;
    }

    // Search by name or email
    if (req.query.search) {
        const searchRegex = new RegExp(req.query.search, 'i');
        filter.$or = [
            { fullName: searchRegex },
            { email: searchRegex }
        ];
    }

    // Execute query with pagination
    const [users, totalCount] = await Promise.all([
        User.find(filter)
            .select('-__v')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),
        User.countDocuments(filter)
    ]);

    // Calculate pagination info
    const totalPages = Math.ceil(totalCount / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: {
            users: users.map(user => ({
                id: user._id,
                email: user.email,
                fullName: user.fullName,
                role: user.role,
                status: user.status,
                lastLogin: user.lastLogin,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            })),
            pagination: {
                currentPage: page,
                totalPages,
                totalUsers: totalCount,
                limit,
                hasNextPage,
                hasPrevPage
            }
        }
    });
});

/**
 * @desc    Get single user by ID
 * @route   GET /api/admin/users/:id
 * @access  Admin
 */
const getUserById = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.params.id);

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
 * @desc    Update user status (activate/deactivate)
 * @route   PATCH /api/admin/users/:id/status
 * @access  Admin
 */
const updateUserStatus = asyncHandler(async (req, res, next) => {
    const { status } = req.body;
    const userId = req.params.id;

    // Prevent admin from deactivating themselves
    if (req.user._id.toString() === userId) {
        return next(new AppError('You cannot change your own status', 400));
    }

    const user = await User.findById(userId);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    // Prevent deactivating other admins (optional security measure)
    if (user.role === 'admin' && status === 'inactive') {
        return next(new AppError('Cannot deactivate admin accounts. Please contact super admin.', 403));
    }

    user.status = status;
    await user.save({ validateBeforeSave: false });

    const action = status === 'active' ? 'activated' : 'deactivated';

    res.status(200).json({
        success: true,
        message: `User ${action} successfully`,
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
 * @desc    Update user role
 * @route   PATCH /api/admin/users/:id/role
 * @access  Admin
 */
const updateUserRole = asyncHandler(async (req, res, next) => {
    const { role } = req.body;
    const userId = req.params.id;

    // Validate role
    if (!['admin', 'user'].includes(role)) {
        return next(new AppError('Invalid role. Must be admin or user.', 400));
    }

    // Prevent admin from changing their own role
    if (req.user._id.toString() === userId) {
        return next(new AppError('You cannot change your own role', 400));
    }

    const user = await User.findById(userId);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    user.role = role;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
        success: true,
        message: `User role updated to ${role} successfully`,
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
 * @desc    Delete user
 * @route   DELETE /api/admin/users/:id
 * @access  Admin
 */
const deleteUser = asyncHandler(async (req, res, next) => {
    const userId = req.params.id;

    // Prevent admin from deleting themselves
    if (req.user._id.toString() === userId) {
        return next(new AppError('You cannot delete your own account', 400));
    }

    const user = await User.findById(userId);

    if (!user) {
        return next(new AppError('User not found', 404));
    }

    // Prevent deleting other admin accounts
    if (user.role === 'admin') {
        return next(new AppError('Cannot delete admin accounts. Please contact super admin.', 403));
    }

    await User.findByIdAndDelete(userId);

    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        data: null
    });
});

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admin/stats
 * @access  Admin
 */
const getDashboardStats = asyncHandler(async (req, res, next) => {
    const [
        totalUsers,
        activeUsers,
        inactiveUsers,
        adminCount,
        regularUserCount,
        recentLogins
    ] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ status: 'active' }),
        User.countDocuments({ status: 'inactive' }),
        User.countDocuments({ role: 'admin' }),
        User.countDocuments({ role: 'user' }),
        User.find({ lastLogin: { $ne: null } })
            .sort({ lastLogin: -1 })
            .limit(5)
            .select('fullName email lastLogin')
    ]);

    res.status(200).json({
        success: true,
        message: 'Dashboard statistics retrieved successfully',
        data: {
            stats: {
                totalUsers,
                activeUsers,
                inactiveUsers,
                adminCount,
                regularUserCount
            },
            recentLogins: recentLogins.map(user => ({
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                lastLogin: user.lastLogin
            }))
        }
    });
});

module.exports = {
    getAllUsers,
    getUserById,
    updateUserStatus,
    updateUserRole,
    deleteUser,
    getDashboardStats
};
