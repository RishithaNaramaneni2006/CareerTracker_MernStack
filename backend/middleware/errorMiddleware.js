// Express 5 sends errors from async functions here automatically
function errorHandler(err, req, res, next) {
  const badInput = err.name === 'ValidationError' || err.name === 'CastError';
  const status = badInput ? 400 : err.status || 500;
  if (status === 500) console.error('REQUEST FAILED:', err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
}

module.exports = errorHandler;
