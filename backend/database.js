import Database from 'better-sqlite3'
import { v4 as uuidv4 } from 'uuid'

let db = null

export const initDatabase = () => {
  db = new Database('app.db')
  db.pragma('journal_mode = WAL')


  db.exec(`
    CREATE TABLE IF NOT EXISTS lesson (
      id TEXT NOT NULL PRIMARY KEY,
      studentName TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      lessonDate TEXT NOT NULL,
      lessonTime TEXT NOT NULL,
      lessonType TEXT NOT NULL,
      duration INTEGER NOT NULL,
      price INTEGER NOT NULL,
      status TEXT NOT NULL,
      notes TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS recipe (
      id TEXT NOT NULL PRIMARY KEY,
      recipeName TEXT NOT NULL,
      region TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      prepTime INTEGER NOT NULL,
      cookTime INTEGER NOT NULL,
      servings INTEGER NOT NULL,
      category TEXT NOT NULL,
      ingredients TEXT NOT NULL,
      instructions TEXT NOT NULL,
      rating INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS culturalcontent (
      id TEXT NOT NULL PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      region TEXT,
      contentType TEXT NOT NULL,
      description TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      tags TEXT,
      readTime INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('Database initialized')
}

export const getDb = () => {
  if (!db) {
    throw new Error('Database not initialized')
  }
  return db
}

export const generateId = () => uuidv4()
