// Run: node init_db.js   (after npm install)
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
const db = new Database(path.join(__dirname, 'database.db'));
db.exec(seed);
console.log('Database initialized: database.db created (seed applied).');
