// routes/enquiries.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validateRequest = require('../middlewares/validateRequest');
const { getDB } = require('../db/db');

// POST /api/enquiries
router.post(
  '/',
  [
    body('product_id').optional().isInt({ min: 1 }).withMessage('product_id must be a positive integer'),
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').optional().isString(),
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  validateRequest,
  (req, res, next) => {
    try {
      const db = getDB();
      const { product_id = null, name, email, phone = null, message } = req.body;

      // optionally check product exists if product_id provided
      if (product_id) {
        const p = db.prepare('SELECT id FROM products WHERE id = ?').get(product_id);
        if (!p) return res.status(400).json({ error: { message: 'product_id does not exist' } });
      }

      const stmt = db.prepare(`
        INSERT INTO enquiries (product_id, name, email, phone, message)
        VALUES (@product_id, @name, @email, @phone, @message)
      `);
      const info = stmt.run({ product_id, name, email, phone, message });

      const inserted = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(info.lastInsertRowid);

      res.status(201).json({ message: 'Enquiry submitted', enquiry: inserted });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/enquiries
// optional: you may protect this endpoint later with simple token auth
router.get('/', (req, res, next) => {
  try {
    const db = getDB();
    const rows = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
    res.json({ enquiries: rows });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
