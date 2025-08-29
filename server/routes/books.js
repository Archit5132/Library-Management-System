const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT id, title, author, genre, available FROM books').all();
  res.json({ books: rows });
});

router.get('/user/:userId/borrows', (req, res) => {
  const userId = req.params.userId;
  const rows = db.prepare(`SELECT b.id as borrow_id, bo.id as book_id, bo.title, bo.author, b.borrowed_at, b.due_at, b.returned_at
    FROM borrows b JOIN books bo ON b.book_id = bo.id
    WHERE b.user_id = ?`).all(userId);
  res.json({ borrows: rows });
});

module.exports = router;
