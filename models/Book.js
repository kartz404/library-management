const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    ISBN: { type: String, unique: true, sparse: true },
    availableCopies: { type: Number, default: 1 },
    totalCopies: { type: Number, default: 1 },
    genre: { type: String },
    publicationYear: { type: Number }
});

module.exports = mongoose.model('Book', bookSchema);
