const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   POST /api/auth/register
// @desc    Register a dummy user
// @access  Public
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }
        user = new User({ name, email, password });
        await user.save();
        res.json({ msg: 'User registered', user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST /api/auth/login
// @desc    Login user & return dummy success
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (!user) {
            // For dummy purposes, if user doesn't exist, maybe just login anyway or fail?
            // Let's stick to fail if not found, as we have register.
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }
        // No password check for dummy auth as requested "No validation required" usually implies loose checks, 
        // but looking for exact string match is safer for "exact match" requirements if strictly implied.
        // However, "No real security" -> we can just check if password matches.
        if (password !== user.password) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        res.json({ msg: 'Logged in successfully', user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
