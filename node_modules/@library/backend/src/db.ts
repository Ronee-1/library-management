import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../library.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      isbn TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      available INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      joinDate TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS loans (
      id TEXT PRIMARY KEY,
      bookId TEXT NOT NULL,
      memberId TEXT NOT NULL,
      loanDate TEXT NOT NULL,
      dueDate TEXT NOT NULL,
      returnDate TEXT,
      FOREIGN KEY (bookId) REFERENCES books (id),
      FOREIGN KEY (memberId) REFERENCES members (id)
    );
  `);
  console.log('Database initialized');
}

export default db;
