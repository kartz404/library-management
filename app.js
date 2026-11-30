const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log("MongoDB connection error:", err));

// Book schema and model
const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    publishedDate: String
});

const Book = mongoose.model('Book', bookSchema);

// API route to handle adding a new book (POST)
app.post('/api/books', async (req, res) => {
    const { title, author, publishedDate } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: 'Title and author are required' });
    }

    try {
        const newBook = new Book({ title, author, publishedDate });
        await newBook.save();
        res.status(201).json(newBook);
    } catch (err) {
        res.status(500).json({ message: 'Failed to add book', error: err.message });
    }
});

// API route to get all books (GET)
app.get('/api/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ message: 'Failed to retrieve books', error: err.message });
    }
});

// Default route for root URL
app.get('/', (req, res) => {
    res.send('Welcome to the Library Management API');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Click to open: http://localhost:${PORT}/api/books`);
});
