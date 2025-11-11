import { Database } from 'sqlite'

export async function seedDatabase(db: Database): Promise<void> {
  try {
    // Clear existing data
    await db.exec('DELETE FROM tasks')
    await db.exec('DELETE FROM columns')
    await db.exec('DELETE FROM boards')
    await db.exec('DELETE FROM users')

    // Insert default user
    const userId = 'user-default'
    await db.run(
      'INSERT INTO users (id, username, role) VALUES (?, ?, ?)',
      [userId, 'default', 'ADMIN']
    )

    // Insert default board
    const boardId = 'board-default'
    await db.run(
      'INSERT INTO boards (id, name, description, created_by) VALUES (?, ?, ?, ?)',
      [boardId, 'Trello Clone MVP', 'Default kanban board for task management', userId]
    )

    // Insert columns
    const todoColumnId = 'column-todo'
    const inProgressColumnId = 'column-in-progress'
    const doneColumnId = 'column-done'

    await db.run(
      'INSERT INTO columns (id, board_id, name, position) VALUES (?, ?, ?, ?)',
      [todoColumnId, boardId, 'TODO', 0]
    )

    await db.run(
      'INSERT INTO columns (id, board_id, name, position) VALUES (?, ?, ?, ?)',
      [inProgressColumnId, boardId, 'IN_PROGRESS', 1]
    )

    await db.run(
      'INSERT INTO columns (id, board_id, name, position) VALUES (?, ?, ?, ?)',
      [doneColumnId, boardId, 'DONE', 2]
    )

    // Insert sample tasks in Todo column
    await db.run(
      'INSERT INTO tasks (id, column_id, title, description, position) VALUES (?, ?, ?, ?, ?)',
      [
        'task-1',
        todoColumnId,
        'Setup project structure',
        'Initialize React frontend and Node backend',
        0,
      ]
    )

    await db.run(
      'INSERT INTO tasks (id, column_id, title, description, position) VALUES (?, ?, ?, ?, ?)',
      [
        'task-2',
        todoColumnId,
        'Create GraphQL schema',
        'Define queries and mutations for tasks',
        1,
      ]
    )

    // Insert sample tasks in In Progress column
    await db.run(
      'INSERT INTO tasks (id, column_id, title, description, position) VALUES (?, ?, ?, ?, ?)',
      [
        'task-3',
        inProgressColumnId,
        'Build Board component',
        'Implement main board view with columns',
        0,
      ]
    )

    // Insert sample tasks in Done column
    await db.run(
      'INSERT INTO tasks (id, column_id, title, description, position) VALUES (?, ?, ?, ?, ?)',
      [
        'task-4',
        doneColumnId,
        'Database setup',
        'Configure SQLite and create tables',
        0,
      ]
    )

    console.log('✅ Database seeded successfully')
  } catch (error) {
    console.error('❌ Database seeding failed:', error)
    throw error
  }
}
