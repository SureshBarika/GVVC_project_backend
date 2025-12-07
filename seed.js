// seed.js
require('dotenv').config();
const path = require('path');
const fs = require('fs');
const { initDB, getDB } = require('./db/db');

const SEED_SQL_FILE = path.join(__dirname, 'seed.sql');

async function seed() {
  try {
    await initDB();
    const db = getDB();

    // If seed.sql exists, run it
    const seedSqlPath = SEED_SQL_FILE;
    if (fs.existsSync(seedSqlPath)) {
      const sql = fs.readFileSync(seedSqlPath, 'utf-8');
      db.exec(sql);
      console.log('Seed SQL executed from seed.sql');
    } else {
      // fallback: insert minimal sample products programmatically
      const sample = [
        ['Aurora Headphones', 'Electronics', 'Over-ear noise-cancelling headphones', 'Premium over-ear headphones with active noise cancellation and 30hr battery life.', 129.99, '/images/headphones.jpg'],
        ['Atlas Notebook', 'Stationery', 'Hardcover ruled notebook', '200-page hardcover notebook with recycled paper and elastic closure.', 9.50, '/images/notebook.jpg'],
        ['Lumen Desk Lamp', 'Home', 'LED desk lamp with dimmer', 'Adjustable arm, touch dimmer, and 3 color temperatures.', 39.00, '/images/desklamp.jpg'],
        ['Voyage Backpack', 'Bags', 'Water-resistant daypack', '30L water-resistant backpack with laptop sleeve and comfy straps.', 59.99, '/images/backpack.jpg'],
        ['Kindle-style E-Reader', 'Electronics', '6-inch glare-free e-ink display', 'Readable in bright sunlight, 8GB storage, weeks battery.', 89.00, '/images/ereader.jpg'],
      ];

      const insert = db.prepare('INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES (?,?,?,?,?,?)');
      const insertMany = db.transaction((items) => {
        for (const row of items) insert.run(...row);
      });
      insertMany(sample);
      console.log('Inserted sample products programmatically');
    }

    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

seed();
