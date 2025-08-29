const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory users and books
let users = []; // { id, name, email, password }
let books = [
  { id: 1, title: "Book A", author: "Author 1", genre: "Fiction", available: true },
  { id: 2, title: "Book B", author: "Author 2", genre: "Non-Fiction", available: true },
  { id: 3, title: "Book C", author: "Author 3", genre: "Fiction", available: true },
  { id: 4, title: "Book D", author: "Author 4", genre: "Sci-Fi", available: true }
];
let borrows = []; // { userId, bookId, due_at }

// ---- AUTH ROUTES ---- //
app.post('/auth/signup', (req, res) => {
  const { name, email, password } = req.body;
  if(users.find(u => u.email === email)) return res.status(400).json({ msg: "Email already exists" });
  const user = { id: users.length + 1, name, email, password };
  users.push(user);
  res.json({ user });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if(!user) return res.status(400).json({ msg: "Invalid credentials" });
  res.json({ user });
});

// ---- BOOK ROUTES ---- //
app.get('/books', (req, res) => {
  res.json({ books });
});

// User borrows
app.get('/books/user/:userId/borrows', (req, res) => {
  const userId = parseInt(req.params.userId);
  const userBorrows = borrows
    .filter(b => b.userId === userId)
    .map(b => {
      const book = books.find(book => book.id === b.bookId);
      return { ...book, due_at: b.due_at };
    });
  res.json({ borrows: userBorrows });
});

// Checkout
app.post('/borrow/checkout', (req, res) => {
  const { userId, bookIds } = req.body;
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 7);

  bookIds.forEach(id => {
    const book = books.find(b => b.id === id);
    if(book && book.available){
      borrows.push({ userId, bookId: id, due_at: dueDate });
      book.available = false;
    }
  });
  res.json({ msg: "Checked out!" });
});

// ---- SERVE FRONTEND ---- //
app.use(express.static(path.join(__dirname, '../client')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

// ---- START SERVER ---- //
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
