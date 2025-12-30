const express = require('express');
const router = express.Router();

const { getProfile, updateProfile, changePassword } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');
const { updateProfileSchema, changePasswordSchema } = require('../validators/authValidator');

// All routes below require authentication
router.use(protect);

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @access  Protected
 */
router.get('/profile', getProfile);

/**
 * @route   PUT /api/users/profile
 * @desc    Update user profile
 * @access  Protected
 */
router.put('/profile', validate(updateProfileSchema), updateProfile);

/**
 * @route   PUT /api/users/change-password
 * @desc    Change user password
 * @access  Protected
 */
router.put('/change-password', validate(changePasswordSchema), changePassword);

module.exports = router;
