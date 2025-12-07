// db/db.js
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const DB_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data', 'products.db');
const SCHEMA_FILE = path.join(__dirname, '..', 'schema.sql');

let db;

function ensureDataDir() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function initDB() {
  return new Promise((resolve, reject) => {
    try {
      ensureDataDir();
      db = new Database(DB_FILE);
      // run schema.sql if exists
      if (fs.existsSync(SCHEMA_FILE)) {
        const sql = fs.readFileSync(SCHEMA_FILE, 'utf-8');
        db.exec(sql);
      }
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

function getDB() {
  if (!db) throw new Error('Database not initialized. Call initDB() first.');
  return db;
}

module.exports = {
  initDB,
  getDB,
};
