export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join('. ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid document ID' });
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
}
