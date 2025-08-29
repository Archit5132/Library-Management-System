const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');
const authRoutes = require('./routes/auth');
const booksRoutes = require('./routes/books');
const borrowRoutes = require('./routes/borrow');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/borrow', borrowRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server started on port', PORT));
