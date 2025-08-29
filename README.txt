Library Management System - Demo (server + simple client)

Included:
- server/: Node + Express API using better-sqlite3 (database.db created by init_db.js)
- client/: simple static client (index.html) that talks to the API

Quick start (Linux / macOS / WSL):
1. cd server
2. npm install
3. npm run init-db   # creates database.db from seed.sql
4. npm start         # starts server at http://localhost:4000
5. Open client/index.html in your browser (or serve it via a simple static server). The client expects the API at http://localhost:4000

Quick start (Windows PowerShell):
1. cd server
2. npm install
3. node init_db.js
4. node server.js
5. Open client/index.html in your browser.

Seeded user: test@example.com / password123

Notes:
- Passwords are plaintext in this demo. For production, replace with bcrypt hashing and JWT sessions.
- If you prefer a React-based frontend (CRA), I can replace the client with a full React app next.
