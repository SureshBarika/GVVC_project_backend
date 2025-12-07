// routes/products.js
const express = require('express');
const router = express.Router();
const { getDB } = require('../db/db');
const { parsePagination } = require('../utils/pagination');

// GET /api/products?search=&category=&page=1&limit=10
router.get('/', (req, res, next) => {
  try {
    const db = getDB();
    const { search, category } = req.query;
    const { limit, offset, page } = parsePagination(req.query);

    // Build dynamic WHERE clause safely
    const where = [];
    const params = {};

    if (search) {
      where.push('(name LIKE @search OR short_desc LIKE @search OR long_desc LIKE @search)');
      params['search'] = `%${search}%`;
    }
    if (category) {
      where.push('category = @category');
      params['category'] = category;
    }
    const whereClause = where.length ? `WHERE ${where.join(' AND ')}` : '';

    // total count
    const countStmt = db.prepare(`SELECT COUNT(*) AS total FROM products ${whereClause}`);
    const total = countStmt.get(params).total;

    // fetch page
    const stmt = db.prepare(
      `SELECT id, name, category, short_desc, price, image_url, created_at
       FROM products
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT @limit OFFSET @offset`
    );

    const rows = stmt.all({ ...params, limit, offset });

    res.json({
      meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
      products: rows
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get('/:id', (req, res, next) => {
  try {
    const db = getDB();
    const id = parseInt(req.params.id, 10);
    if (!id) return res.status(400).json({ error: { message: 'Invalid product id' } });

    const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
    const product = stmt.get(id);
    if (!product) return res.status(404).json({ error: { message: 'Product not found' } });

    res.json({ product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
