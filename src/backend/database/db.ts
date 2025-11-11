import sqlite3 from 'sqlite3'
import { open, Database } from 'sqlite'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let db: Database | null = null

export async function initDatabase(): Promise<Database> {
  if (db) {
    return db
  }

  const dbPath = process.env.DATABASE_URL || path.join(__dirname, '../../..', 'trello.db')

  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })

    // Enable foreign keys
    await db.exec('PRAGMA foreign_keys = ON')

    // Set connection configuration
    db.configure('busyTimeout', 5000)

    console.log(`✅ Database connected: ${dbPath}`)
    return db
  } catch (error) {
    console.error('❌ Database connection failed:', error)
    throw error
  }
}

export function getDatabase(): Database {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.')
  }
  return db
}

export async function closeDatabase(): Promise<void> {
  if (db) {
    await db.close()
    db = null
    console.log('✅ Database connection closed')
  }
}
