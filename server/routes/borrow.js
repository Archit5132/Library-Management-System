const express = require('express');
const router = express.Router();
const db = require('../db');

function userHasActiveOrOverdue(userId) {
  const rows = db.prepare('SELECT * FROM borrows WHERE user_id = ? AND returned_at IS NULL').all(userId);
  if (!rows || rows.length === 0) return { activeCount: 0, hasOverdue: false };
  const now = new Date();
  const hasOverdue = rows.some(r => new Date(r.due_at) < now);
  return { activeCount: rows.length, hasOverdue };
}

router.post('/checkout', (req, res) => {
  const { userId, bookIds } = req.body;
  if (!userId || !Array.isArray(bookIds)) return res.status(400).json({ msg: 'Bad request' });

  const status = userHasActiveOrOverdue(userId);
  if (status.hasOverdue) return res.status(400).json({ msg: 'You have overdue books. Return them first.' });
  if (status.activeCount + bookIds.length > 3) return res.status(400).json({ msg: 'Cannot borrow more than 3 books' });

  const placeholders = bookIds.map(()=>'?').join(',');
  const availableRows = db.prepare(`SELECT id FROM books WHERE id IN (${placeholders}) AND available=1`).all(...bookIds);
  if (availableRows.length !== bookIds.length) return res.status(400).json({ msg: 'One or more books not available' });

  const insertBorrow = db.prepare('INSERT INTO borrows (user_id, book_id, borrowed_at, due_at) VALUES (?,?,?,?)');
  const updateBook = db.prepare('UPDATE books SET available = 0 WHERE id = ?');
  const now = new Date();
  const borrowedAt = now.toISOString();
  const dueAt = new Date(now.getTime() + 7*24*60*60*1000).toISOString();

  const tx = db.transaction(()=>{
    for(const bid of bookIds){
      insertBorrow.run(userId, bid, borrowedAt, dueAt);
      updateBook.run(bid);
    }
  });

  try{
    tx();
    res.json({ msg: 'Checked out', dueAt });
  }catch(err){
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/return', (req, res) => {
  const { borrowId } = req.body;
  if (!borrowId) return res.status(400).json({ msg: 'No borrow id' });
  const borrow = db.prepare('SELECT * FROM borrows WHERE id = ?').get(borrowId);
  if (!borrow) return res.status(404).json({ msg: 'Borrow not found' });
  if (borrow.returned_at) return res.status(400).json({ msg: 'Already returned' });

  const now = new Date().toISOString();
  const update = db.prepare('UPDATE borrows SET returned_at = ? WHERE id = ?');
  const updateBook = db.prepare('UPDATE books SET available = 1 WHERE id = ?');
  const tx = db.transaction(()=>{
    update.run(now, borrowId);
    updateBook.run(borrow.book_id);
  });
  try{ tx(); res.json({ msg: 'Returned' }); }
  catch(e){ console.error(e); res.status(500).json({ msg: 'Server error' }); }
});

module.exports = router;
