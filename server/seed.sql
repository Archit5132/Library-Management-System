PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT,
  genre TEXT,
  available INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS borrows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,
  borrowed_at TEXT NOT NULL,
  due_at TEXT NOT NULL,
  returned_at TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(book_id) REFERENCES books(id)
);

INSERT OR IGNORE INTO users (id, name, email, password) VALUES
(1, 'Test User', 'test@example.com', 'password123');

INSERT OR IGNORE INTO books (id, title, author, genre, available) VALUES
(1, 'Dracula', 'Bram Stoker', 'Horror', 1),
(2, 'Frankenstein', 'Mary Shelley', 'Horror', 1),
(3, '1984', 'George Orwell', 'Fiction', 1),
(4, 'Dune', 'Frank Herbert', 'Sci-Fi', 1),
(5, 'Neuromancer', 'William Gibson', 'Sci-Fi', 1),
(6, 'The Hobbit', 'J.R.R. Tolkien', 'Fiction', 1),
(7, 'The Shining', 'Stephen King', 'Horror', 1),
(8, 'Foundation', 'Isaac Asimov', 'Sci-Fi', 1);
