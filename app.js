const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const bookRoutes = require('./routes/books');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log("MongoDB connection error:", err));

// API routes
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);

// Default route for root URL
app.get('/', (req, res) => {
    res.send('Welcome to the Library Management API');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Click to open: http://localhost:${PORT}/api/books`);
});
