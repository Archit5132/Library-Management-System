const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ msg: 'Missing fields' });
  try {
    const stmt = db.prepare('INSERT INTO users (name,email,password) VALUES (?,?,?)');
    const info = stmt.run(name, email, password);
    const user = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(info.lastInsertRowid);
    res.json({ user });
  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(400).json({ msg: 'Email already used' });
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Missing fields' });
  const user = db.prepare('SELECT id, name, email, password FROM users WHERE email = ?').get(email);
  if (!user || user.password !== password) return res.status(401).json({ msg: 'Invalid credentials' });
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

module.exports = router;
