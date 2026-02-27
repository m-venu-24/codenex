const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @desc    Update user location
// @route   PUT /api/users/location
// @access  Private
router.put('/location', protect, async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                lastLocation: {
                    latitude,
                    longitude,
                    timestamp: Date.now()
                }
            },
            { new: true, runValidators: true }
        );

        res.status(200).json({ success: true, data: user.lastLocation });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// @desc    Get all users (for high-authority map view)
// @route   GET /api/users
// @access  Private (Admin/Doctor)
router.get('/', protect, authorize('admin'), async (req, res) => {
    try {
        const users = await User.find().select('name email role lastLocation');
        res.status(200).json({ success: true, count: users.length, data: users });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

module.exports = router;
