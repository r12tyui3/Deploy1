const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateUserStatus,
    updateUserRole,
    deleteUser,
    getDashboardStats
} = require('../controllers/adminController');

const { protect, isAdmin } = require('../middleware/authMiddleware');
const { validateObjectId, sanitizePagination, validate } = require('../middleware/validateMiddleware');
const { updateStatusSchema } = require('../validators/authValidator');

// All routes below require authentication and admin role
router.use(protect);
router.use(isAdmin);

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Admin
 */
router.get('/stats', getDashboardStats);

/**
 * @route   GET /api/admin/users
 * @desc    Get all users with pagination
 * @access  Admin
 */
router.get('/users', sanitizePagination, getAllUsers);

/**
 * @route   GET /api/admin/users/:id
 * @desc    Get user by ID
 * @access  Admin
 */
router.get('/users/:id', validateObjectId('id'), getUserById);

/**
 * @route   PATCH /api/admin/users/:id/status
 * @desc    Update user status (activate/deactivate)
 * @access  Admin
 */
router.patch(
    '/users/:id/status',
    validateObjectId('id'),
    validate(updateStatusSchema),
    updateUserStatus
);

/**
 * @route   PATCH /api/admin/users/:id/role
 * @desc    Update user role
 * @access  Admin
 */
router.patch('/users/:id/role', validateObjectId('id'), updateUserRole);

/**
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete user
 * @access  Admin
 */
router.delete('/users/:id', validateObjectId('id'), deleteUser);

module.exports = router;
