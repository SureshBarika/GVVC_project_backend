// middlewares/validateRequest.js
const { validationResult } = require('express-validator');

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = 'Validation failed';
    return res.status(400).json({ error: { message, details: errors.array() } });
  }
  next();
};
