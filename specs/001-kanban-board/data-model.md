# Data Model: Kanban Board

**Feature**: Kanban Board (001-kanban-board)  
**Phase**: Phase 1  
**Date**: 2025-11-11  
**Status**: ✅ Complete

## Entity Diagram

```
┌─────────────────┐
│     BOARD       │
├─────────────────┤
│ id (PK)         │
│ name            │
│ created_at      │
└────────┬────────┘
         │ 1:many
         │
┌────────▼────────┐
│    COLUMN       │
├─────────────────┤
│ id (PK)         │
│ board_id (FK)   │
│ name            │
│ position        │
│ created_at      │
└────────┬────────┘
         │ 1:many
         │
┌────────▼────────┐
│     TASK        │
├─────────────────┤
│ id (PK)         │
│ column_id (FK)  │
│ title           │
│ description     │
│ position        │
│ created_at      │
│ updated_at      │
└─────────────────┘

┌─────────────────┐
│      USER       │ (Future authentication layer)
├─────────────────┤
│ id (PK)         │
│ name            │
│ role            │
│ created_at      │
└─────────────────┘
```

---

## Entities

### 1. Board

**Purpose**: Container for all columns and tasks in a project.

**Fields**:
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | UUID/String | PK, NOT NULL | Auto-generated unique identifier |
| `name` | String | NOT NULL, max 255 | Project name (e.g., "Q1 Planning") |
| `created_at` | DateTime | NOT NULL | ISO 8601 timestamp |

**Validation Rules**:
- `name` must be non-empty and max 255 characters
- `name` should be unique per deployment

**Relationships**:
- One Board has many Columns
- Seed with one default board on initialization

**Example**:
```javascript
{
  id: "board-001",
  name: "Trello Clone MVP",
  created_at: "2025-11-11T10:00:00Z"
}
```

---

### 2. Column

**Purpose**: Represents a project stage (Todo, In Progress, Done).

**Fields**:
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | UUID/String | PK, NOT NULL | Auto-generated |
| `board_id` | UUID/String | FK, NOT NULL | References Board.id |
| `name` | String | NOT NULL, max 100 | Stage name (enum-like) |
| `position` | Integer | NOT NULL | Display order (0, 1, 2...) |
| `created_at` | DateTime | NOT NULL | ISO 8601 timestamp |

**Validation Rules**:
- `name` must be one of: "Todo", "In Progress", "Done" (for MVP; future: configurable)
- `position` must be unique per board
- `position` must be >= 0

**Relationships**:
- Many Columns belong to one Board
- One Column has many Tasks

**Example**:
```javascript
[
  {
    id: "col-001",
    board_id: "board-001",
    name: "Todo",
    position: 0,
    created_at: "2025-11-11T10:00:00Z"
  },
  {
    id: "col-002",
    board_id: "board-001",
    name: "In Progress",
    position: 1,
    created_at: "2025-11-11T10:00:00Z"
  },
  {
    id: "col-003",
    board_id: "board-001",
    name: "Done",
    position: 2,
    created_at: "2025-11-11T10:00:00Z"
  }
]
```

---

### 3. Task

**Purpose**: Individual task card displayed on the board.

**Fields**:
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | UUID/String | PK, NOT NULL | Auto-generated |
| `column_id` | UUID/String | FK, NOT NULL | References Column.id |
| `title` | String | NOT NULL, max 500 | Task name |
| `description` | String | Optional, max 5000 | Task details (markdown optional) |
| `position` | Float/Integer | NOT NULL | Order within column (0.0, 1.0, 2.0...) |
| `created_at` | DateTime | NOT NULL | ISO 8601 timestamp |
| `updated_at` | DateTime | NOT NULL | ISO 8601 timestamp |

**Validation Rules**:
- `title` must be non-empty (reject whitespace-only strings)
- `title` max 500 characters
- `description` optional, max 5000 characters (rich text safe)
- `position` must be >= 0 and unique within column
- `updated_at` must be >= `created_at`

**Relationships**:
- Many Tasks belong to one Column
- Moving to another column updates `column_id` and resets `position`

**Example**:
```javascript
{
  id: "task-001",
  column_id: "col-001",
  title: "Design database schema",
  description: "Create ERD and define all tables with constraints",
  position: 0,
  created_at: "2025-11-11T10:05:00Z",
  updated_at: "2025-11-11T10:05:00Z"
}
```

---

### 4. User (Future Layer)

**Purpose**: Stores user information and roles for future authentication/authorization.

**Fields**:
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| `id` | UUID/String | PK, NOT NULL | Auto-generated |
| `name` | String | NOT NULL, max 255 | User display name |
| `role` | Enum | NOT NULL | "admin", "user", "viewer" |
| `created_at` | DateTime | NOT NULL | ISO 8601 timestamp |

**Validation Rules**:
- `name` must be non-empty, max 255 characters
- `role` must be one of: "admin", "user", "viewer"

**Seed Data** (on initialization):
```javascript
[
  {
    id: "user-admin",
    name: "Admin User",
    role: "admin",
    created_at: "2025-11-11T09:00:00Z"
  },
  {
    id: "user-default",
    name: "Default User",
    role: "user",
    created_at: "2025-11-11T09:00:00Z"
  }
]
```

---

## State Transitions

### Task State Machine

```
Create Task
    ↓
Task in "Todo" Column
    ↓
Move to "In Progress" (via drag-drop)
    ↓
Task in "In Progress" Column
    ↓
Move to "Done" (via drag-drop)
    ↓
Task in "Done" Column
    ↓
Delete Task
    ↓
Task Deleted (removed from DB)

Alternative flows:
- Reorder within same column (position changes, column_id same)
- Edit task (title/description updated, column_id unchanged)
- Move from "Done" back to "In Progress"
```

---

## Database Schema (SQLite)

```sql
-- Board Table
CREATE TABLE boards (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Column Table
CREATE TABLE columns (
  id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL,
  name TEXT NOT NULL,
  position INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE,
  UNIQUE(board_id, position),
  CHECK(position >= 0)
);

-- Task Table
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  column_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  position REAL NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (column_id) REFERENCES columns(id) ON DELETE CASCADE,
  UNIQUE(column_id, position),
  CHECK(position >= 0),
  CHECK(title != ''),
  CHECK(length(title) <= 500),
  CHECK(length(description) <= 5000)
);

-- User Table (for future auth)
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'user', 'viewer')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for Performance
CREATE INDEX idx_columns_board_id ON columns(board_id);
CREATE INDEX idx_tasks_column_id ON tasks(column_id);
CREATE INDEX idx_tasks_position ON tasks(column_id, position);
```

---

## Seed Data

**File**: `src/backend/database/seeds/001_seed_initial_data.ts`

On application initialization, create:

1. **One Board**:
   ```
   id: "default-board"
   name: "Trello Clone MVP"
   ```

2. **Three Columns**:
   ```
   Todo (position: 0)
   In Progress (position: 1)
   Done (position: 2)
   ```

3. **Sample Tasks** (optional, for development):
   ```
   3-5 sample tasks distributed across columns for demo
   ```

4. **Seeded Users**:
   ```
   Admin user
   Default user
   ```

---

## API Constraints

**Pagination**:
- Use cursor-based pagination for task lists (GraphQL `after`/`before`)
- Default page size: 20 tasks per column
- Maximum page size: 100 tasks

**Sorting**:
- Tasks ordered by `position` (ascending)
- Columns ordered by `position` (ascending)

**Caching**:
- Apollo Client cache invalidation on mutations
- Short-lived HTTP cache headers on GraphQL endpoint (optional)

---

## Migration Path

### Phase 1 (Current - MVP):
- SQLite for development
- No authentication
- Single board
- 3 predefined columns

### Phase 2 (Future):
- PostgreSQL migration
- Multi-user support
- User authentication (JWT/OAuth)
- User roles and permissions
- Per-user task assignments

### Phase 3 (Future):
- Custom columns
- Task labels, priorities, due dates
- Board templates
- Team/project management

---

## Notes

- All timestamps are stored in ISO 8601 format (UTC)
- UUIDs can be replaced with auto-incrementing integers if preferred
- Float `position` field allows fine-grained ordering without rewriting entire column on single insertion
- `ON DELETE CASCADE` ensures data consistency (deleting board deletes all columns and tasks)
