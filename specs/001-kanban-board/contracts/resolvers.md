# GraphQL Resolvers: Kanban Board

**Feature**: Kanban Board (001-kanban-board)  
**Phase**: Phase 1  
**Date**: 2025-11-11

## Resolver Implementation Guide

This document describes how each GraphQL resolver should be implemented.

---

## Query Resolvers

### Query.board(id: ID!) → Board

**Purpose**: Fetch a board with all columns and tasks

**Implementation**:
```typescript
async board(_, { id }, context) {
  const board = await boardService.getBoardWithColumns(id);
  if (!board) throw new NotFoundError('Board not found');
  return board;
}
```

**Database Query**:
```sql
SELECT b.*, json_group_array(
  json_object(
    'id', c.id,
    'name', c.name,
    'position', c.position,
    'createdAt', c.created_at
  )
) as columns
FROM boards b
LEFT JOIN columns c ON b.id = c.board_id
WHERE b.id = ?
GROUP BY b.id
```

**Error Handling**:
- Return 404 if board not found
- Return 500 if database error

**Performance**:
- Should execute in <100ms
- Result cached in Apollo

---

### Query.columnTasks(columnId, first, after) → TaskConnection

**Purpose**: Fetch paginated tasks in a column

**Implementation**:
```typescript
async columnTasks(_, { columnId, first = 20, after }, context) {
  const tasks = await taskService.getTasksByColumnWithPagination(
    columnId,
    { first, after }
  );
  return {
    edges: tasks.map(task => ({
      cursor: Buffer.from(task.id).toString('base64'),
      node: task
    })),
    pageInfo: {
      hasNextPage: tasks.length === first,
      hasPreviousPage: !!after,
      endCursor: tasks[tasks.length - 1]?.id
    },
    totalCount: await taskService.getTaskCount(columnId)
  };
}
```

**Database Query** (cursor-based pagination):
```sql
SELECT *
FROM tasks
WHERE column_id = ?
  AND (? IS NULL OR position > ?)
ORDER BY position ASC
LIMIT ? + 1
```

**Validation**:
- `columnId` must exist
- `first` must be 1-100
- Return empty connection if column has no tasks

---

### Query.task(id: ID!) → Task

**Purpose**: Fetch a single task

**Implementation**:
```typescript
async task(_, { id }, context) {
  const task = await taskService.getTask(id);
  if (!task) throw new NotFoundError('Task not found');
  return task;
}
```

**Error Handling**:
- Return 404 if task not found

---

### Query.columns(boardId: ID!) → [Column]

**Purpose**: Fetch all columns for a board

**Implementation**:
```typescript
async columns(_, { boardId }, context) {
  const columns = await columnService.getColumnsByBoard(boardId);
  if (!columns.length) throw new NotFoundError('Board has no columns');
  return columns;
}
```

**Database Query**:
```sql
SELECT * FROM columns
WHERE board_id = ?
ORDER BY position ASC
```

---

### Query.me → User

**Purpose**: Fetch current user (placeholder for future auth)

**Implementation** (MVP):
```typescript
async me(_, {}, context) {
  // Return default user for MVP
  return {
    id: 'user-default',
    name: 'Default User',
    role: 'USER',
    createdAt: '2025-11-11T09:00:00Z'
  };
}
```

---

### Query.health → String

**Purpose**: Health check endpoint

**Implementation**:
```typescript
async health(_, {}, context) {
  const dbHealthy = await db.query('SELECT 1');
  if (!dbHealthy) throw new Error('Database unhealthy');
  return 'OK';
}
```

---

## Mutation Resolvers

### Mutation.createTask(input: CreateTaskInput!) → Task

**Purpose**: Create a new task in a column

**Input Validation**:
- `columnId` must exist and reference valid column
- `title` must be non-empty, ≤ 500 chars
- `description` optional, max 5000 chars
- Reject whitespace-only titles

**Implementation**:
```typescript
async createTask(_, { input }, context) {
  const { columnId, title, description } = input;
  
  // Validate
  if (!title?.trim()) throw new ValidationError('Title required');
  if (title.length > 500) throw new ValidationError('Title too long');
  if (description && description.length > 5000) {
    throw new ValidationError('Description too long');
  }
  
  // Get column max position
  const lastTask = await taskService.getLastTaskInColumn(columnId);
  const newPosition = (lastTask?.position ?? -1) + 1;
  
  // Create task
  const task = await taskService.createTask({
    columnId,
    title: title.trim(),
    description: description?.trim() || null,
    position: newPosition
  });
  
  return task;
}
```

**Database Operation**:
```sql
INSERT INTO tasks (id, column_id, title, description, position, created_at, updated_at)
VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
```

**Error Handling**:
- 400 ValidationError if inputs invalid
- 404 NotFoundError if column not found
- 500 on database error

**Side Effects**:
- Update Apollo cache (optimistic update on client)

---

### Mutation.updateTask(input: UpdateTaskInput!) → Task

**Purpose**: Update task title/description

**Input Validation**:
- `id` must reference existing task
- `title` optional, if provided must be non-empty and ≤ 500 chars
- `description` optional, max 5000 chars

**Implementation**:
```typescript
async updateTask(_, { input }, context) {
  const { id, title, description } = input;
  
  const task = await taskService.getTask(id);
  if (!task) throw new NotFoundError('Task not found');
  
  // Validate
  if (title !== undefined && (!title?.trim() || title.length > 500)) {
    throw new ValidationError('Invalid title');
  }
  if (description && description.length > 5000) {
    throw new ValidationError('Description too long');
  }
  
  const updated = await taskService.updateTask(id, {
    title: title ? title.trim() : undefined,
    description: description ? description.trim() : undefined
  });
  
  return updated;
}
```

**Database Operation**:
```sql
UPDATE tasks
SET title = COALESCE(?, title),
    description = COALESCE(?, description),
    updated_at = CURRENT_TIMESTAMP
WHERE id = ?
```

---

### Mutation.deleteTask(id: ID!) → Boolean

**Purpose**: Delete a task

**Implementation**:
```typescript
async deleteTask(_, { id }, context) {
  const deleted = await taskService.deleteTask(id);
  if (!deleted) throw new NotFoundError('Task not found');
  return true;
}
```

**Database Operation**:
```sql
DELETE FROM tasks WHERE id = ?
```

**Side Effects**:
- Remove from Apollo cache

---

### Mutation.moveTask(input: MoveTaskInput!) → Task

**Purpose**: Move task to another column and update position

**Input Validation**:
- `taskId` must exist
- `targetColumnId` must exist and be different from current column
- `position` must be >= 0

**Implementation**:
```typescript
async moveTask(_, { input }, context) {
  const { taskId, targetColumnId, position } = input;
  
  const task = await taskService.getTask(taskId);
  if (!task) throw new NotFoundError('Task not found');
  
  const targetColumn = await columnService.getColumn(targetColumnId);
  if (!targetColumn) throw new NotFoundError('Target column not found');
  
  if (position < 0) throw new ValidationError('Invalid position');
  
  // Reorder tasks in target column if needed
  await taskService.shiftTaskPositions(targetColumnId, position);
  
  const updated = await taskService.updateTask(taskId, {
    column_id: targetColumnId,
    position
  });
  
  return updated;
}
```

**Database Operations**:
```sql
-- Shift positions in target column
UPDATE tasks
SET position = position + 1
WHERE column_id = ? AND position >= ?

-- Update task
UPDATE tasks
SET column_id = ?, position = ?, updated_at = CURRENT_TIMESTAMP
WHERE id = ?
```

**Side Effects**:
- Optimistic update on client
- Apollo cache invalidation for both columns

---

### Mutation.reorderTask(input: ReorderTaskInput!) → Task

**Purpose**: Reorder task within same column

**Input Validation**:
- `taskId` must exist
- `newPosition` must be >= 0

**Implementation**:
```typescript
async reorderTask(_, { input }, context) {
  const { taskId, newPosition } = input;
  
  const task = await taskService.getTask(taskId);
  if (!task) throw new NotFoundError('Task not found');
  
  if (newPosition < 0) throw new ValidationError('Invalid position');
  
  // Shift other tasks as needed
  if (newPosition > task.position) {
    // Moving down
    await db.query(
      'UPDATE tasks SET position = position - 1 WHERE column_id = ? AND position > ? AND position <= ?',
      [task.column_id, task.position, newPosition]
    );
  } else if (newPosition < task.position) {
    // Moving up
    await db.query(
      'UPDATE tasks SET position = position + 1 WHERE column_id = ? AND position >= ? AND position < ?',
      [task.column_id, newPosition, task.position]
    );
  }
  
  const updated = await taskService.updateTask(taskId, {
    position: newPosition
  });
  
  return updated;
}
```

---

## Error Codes

All errors returned as GraphQL errors in response:

| Code | HTTP Status | Message | Cause |
|------|-------------|---------|-------|
| `VALIDATION_ERROR` | 400 | Input validation failed | Invalid input data |
| `NOT_FOUND` | 404 | Resource not found | ID doesn't exist |
| `CONFLICT` | 409 | Resource already exists | Duplicate unique constraint |
| `INTERNAL_ERROR` | 500 | Internal server error | Database/system error |

**Error Response Format**:
```json
{
  "errors": [
    {
      "message": "Title required",
      "extensions": {
        "code": "VALIDATION_ERROR"
      }
    }
  ]
}
```

---

## Performance Targets

| Operation | Target | Notes |
|-----------|--------|-------|
| Create task | <100ms | Includes DB write |
| Update task | <50ms | Excludes I/O wait |
| Move task | <150ms | Includes reordering |
| Query tasks | <100ms | Per page of 20 |
| Query board | <200ms | Includes all columns + task counts |

---

## Testing Strategy

**Unit Tests** (per resolver):
- Mock `taskService`, `columnService`, `boardService`
- Verify error handling (validation, not found)
- Verify correct service method called with right args

**Integration Tests** (via Apollo Server):
- Spin up in-memory SQLite database
- Execute full mutations/queries
- Verify database state after operations
- Test edge cases (empty column, max position, etc.)

**Example Unit Test**:
```typescript
describe('Mutation.createTask', () => {
  it('creates task with valid input', async () => {
    const mockTaskService = {
      getLastTaskInColumn: jest.fn().mockResolvedValue(null),
      createTask: jest.fn().mockResolvedValue({ id: 'task-1', ... })
    };
    
    const result = await createTask(null, {
      input: { columnId: 'col-1', title: 'New Task' }
    }, { taskService: mockTaskService });
    
    expect(mockTaskService.createTask).toHaveBeenCalledWith({
      columnId: 'col-1',
      title: 'New Task',
      position: 0
    });
    expect(result.id).toBe('task-1');
  });
  
  it('rejects empty title', async () => {
    await expect(createTask(null, {
      input: { columnId: 'col-1', title: '  ' }
    })).rejects.toThrow('Title required');
  });
});
```
