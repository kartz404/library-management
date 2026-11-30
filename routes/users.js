const express = require('express');
const router = express.Router();
const User = require('../models/User');
const handleError = require('./handleError');

// Register a new user
router.post('/', async (req, res) => {
    const { name, email, membershipType } = req.body;
    try {
        const user = new User({ name, email, membershipType });
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        handleError(res, error, "Error registering the user.");
    }
});

// Get all users
router.get('/', async (req, res) => {
    try {
        const users = await User.find().populate('borrowedBooks');
        res.json(users);
    } catch (error) {
        handleError(res, error, "Error fetching users.");
    }
});

// Get user by ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).populate('borrowedBooks');
        if (!user) {
            return res.status(404).json({ error: "User not found." });
        }
        res.json(user);
    } catch (error) {
        handleError(res, error, "Error fetching the user.");
    }
});

// Update a user
router.put('/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedUser) {
            return res.status(404).json({ error: "User not found." });
        }
        res.json(updatedUser);
    } catch (error) {
        handleError(res, error, "Error updating the user.");
    }
});

// Delete a user
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "User not found." });
        }
        res.json({ message: "User deleted successfully." });
    } catch (error) {
        handleError(res, error, "Error deleting the user.");
    }
});

module.exports = router;
