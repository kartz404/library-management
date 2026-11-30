// Maps Mongoose/MongoDB errors to sensible HTTP responses.
module.exports = function handleError(res, error, fallbackMessage) {
    if (error.name === 'ValidationError') {
        return res.status(400).json({ error: error.message });
    }
    if (error.name === 'CastError') {
        return res.status(400).json({ error: `Invalid ${error.path}: ${error.value}` });
    }
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue || {})[0] || 'field';
        return res.status(409).json({ error: `A record with this ${field} already exists.` });
    }
    console.error(error);
    return res.status(500).json({ error: fallbackMessage });
};
