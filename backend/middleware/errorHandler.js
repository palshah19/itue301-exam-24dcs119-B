exports.notFound = (req, res) =>
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });

exports.errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.name === 'ValidationError')
    return res.status(400).json({ success: false, message: 'Validation failed', errors: Object.values(err.errors).map((e) => e.message) });
  if (err.code === 11000)
    return res.status(409).json({ success: false, message: `Already exists: ${Object.keys(err.keyPattern || {}).join(', ')}` });
  if (err.name === 'CastError')
    return res.status(400).json({ success: false, message: `Invalid value for ${err.path}` });
  console.error(err);
  res.status(500).json({ success: false, message: 'Internal server error' });
};
