// database.js
// Activity 4: Setting Up the SQLite Database
// Sits next to App.js at the project root (NOT inside screens/)

import * as SQLite from "expo-sqlite";

let db = null;

// Opens (or creates) the database and builds the table on first run
export async function getDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("bookstore.db");

    // CREATE TABLE IF NOT EXISTS — safe to call on every launch
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT,
        category TEXT,
        pages INTEGER
      );
    `);

    // Seed 5 default books only if the table is empty
    const count = await db.getFirstAsync("SELECT COUNT(*) as cnt FROM books;");
    if (count.cnt === 0) {
      await db.runAsync(
        "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
        ["Quran", "Divine Revelation", "Islamic Studies", 604]
      );
      await db.runAsync(
        "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
        ["Tafsir", "Ibn Kathir", "Islamic Studies", 1200]
      );
      await db.runAsync(
        "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
        ["Algorithms", "Cormen, Leiserson, Rivest", "Computer Science", 1292]
      );
      await db.runAsync(
        "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
        ["Biology", "Campbell & Reece", "Science", 1464]
      );
      await db.runAsync(
        "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
        ["Stories", "Various Authors", "Literature", 320]
      );
    }
  }
  return db;
}

// CREATE — insert a new book
export async function addBook(title, author, category, pages) {
  const database = await getDb();
  await database.runAsync(
    "INSERT INTO books (title, author, category, pages) VALUES (?, ?, ?, ?);",
    [title, author, category, pages]
  );
}

// READ — return all books newest first
export async function getAllBooks() {
  const database = await getDb();
  return await database.getAllAsync("SELECT * FROM books ORDER BY id ASC;");
}

// UPDATE — change an existing book's fields by id
export async function updateBook(id, title, author, category, pages) {
  const database = await getDb();
  await database.runAsync(
    "UPDATE books SET title = ?, author = ?, category = ?, pages = ? WHERE id = ?;",
    [title, author, category, pages, id]
  );
}

// DELETE — remove a book by id
export async function deleteBook(id) {
  const database = await getDb();
  await database.runAsync("DELETE FROM books WHERE id = ?;", [id]);
}
