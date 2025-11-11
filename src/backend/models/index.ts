export interface User {
  id: string
  username: string
  role: 'ADMIN' | 'USER' | 'VIEWER'
  created_at: string
  updated_at: string
}

export interface Board {
  id: string
  name: string
  description?: string
  created_by: string
  created_at: string
  updated_at: string
  columns?: Column[]
}

export interface Column {
  id: string
  board_id: string
  name: 'TODO' | 'IN_PROGRESS' | 'DONE'
  position: number
  created_at: string
  updated_at: string
  tasks?: Task[]
}

export interface Task {
  id: string
  column_id: string
  title: string
  description?: string
  position: number
  created_at: string
  updated_at: string
}

export type CreateTaskInput = Omit<Task, 'id' | 'created_at' | 'updated_at'>
export type UpdateTaskInput = Partial<Omit<Task, 'id' | 'created_at' | 'updated_at' | 'column_id'>>
export type MoveTaskInput = { taskId: string; targetColumnId: string; position: number }
export type ReorderTaskInput = { taskId: string; newPosition: number }
