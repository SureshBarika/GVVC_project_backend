// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const productsRouter = require('./routes/products');
const enquiriesRouter = require('./routes/enquiries');
const { initDB } = require('./db/db');
const errorHandler = require('./middlewares/errorHandler');

const PORT = process.env.PORT || 3001;

const app = express();

// middlewares
app.use(cors());
app.use(bodyParser.json());

// initialize DB (creates file and tables if missing)
initDB()
  .then(() => {
    console.log('Database initialized');
  })
  .catch(err => {
    console.error('DB init error', err);
    process.exit(1);
  });

// routes
app.use('/api/products', productsRouter);
app.use('/api/enquiries', enquiriesRouter);

// health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// global error handler
app.use(errorHandler);

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
