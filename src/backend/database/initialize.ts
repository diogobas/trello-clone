import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { initDatabase, closeDatabase } from './db.ts'
import { seedDatabase } from './seeds/001_seed_initial_data.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function initialize(): Promise<void> {
  try {
    console.log('🚀 Initializing database...')

    // Initialize database connection
    const db = await initDatabase()

    // Read and execute migrations
    const migrationsDir = path.join(__dirname, 'migrations')
    const migrationFile = path.join(migrationsDir, '001_initial_schema.sql')

    if (fs.existsSync(migrationFile)) {
      const sql = fs.readFileSync(migrationFile, 'utf-8')
      await db.exec(sql)
      console.log('✅ Migrations executed')
    }

    // Seed database with initial data
    await seedDatabase(db)

    console.log('✅ Database initialization complete')

    // Close connection
    await closeDatabase()

    process.exit(0)
  } catch (error) {
    console.error('❌ Database initialization failed:', error)
    process.exit(1)
  }
}

initialize()
