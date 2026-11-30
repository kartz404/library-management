const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// Add a new book
router.post('/', async (req, res) => {
    const { title, author, ISBN, availableCopies, totalCopies, genre, publicationYear } = req.body;
    try {
        const book = new Book({ title, author, ISBN, availableCopies, totalCopies, genre, publicationYear });
        await book.save();
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ error: "Error adding the book." });
    }
});

// Get all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: "Error fetching books." });
    }
});

// Get book by ID
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ error: "Book not found." });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ error: "Error fetching the book." });
    }
});

// Update a book
router.put('/:id', async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedBook);
    } catch (error) {
        res.status(500).json({ error: "Error updating the book." });
    }
});

// Delete a book
router.delete('/:id', async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book deleted successfully." });
    } catch (error) {
        res.status(500).json({ error: "Error deleting the book." });
    }
});

module.exports = router;
