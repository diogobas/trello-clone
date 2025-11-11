# Quickstart: Kanban Board Development Setup

**Feature**: Kanban Board (001-kanban-board)  
**Phase**: Phase 1  
**Date**: 2025-11-11

## Prerequisites

- Node.js 18+ LTS
- npm or yarn
- SQLite3 (usually pre-installed on macOS/Linux)
- VS Code or preferred IDE

## Repository Structure

```
trello-clone/
├── src/
│   ├── frontend/              # React application
│   └── backend/               # Node.js/Apollo Server
├── tests/                     # Unit and integration tests
├── package.json               # Root dependencies
├── tsconfig.json             # TypeScript config
└── .env.example              # Environment template
```

## Installation & Setup

### 1. Clone Repository

```bash
git clone <repo-url>
cd trello-clone
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- **Frontend**: React, React Router, Apollo Client, MUI, TypeScript
- **Backend**: Apollo Server, GraphQL, SQLite3, Express (optional)
- **Testing**: Jest, React Testing Library

### 3. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

**`.env.example` template**:
```env
# Backend
BACKEND_PORT=4000
DATABASE_URL=sqlite:./dev.db
NODE_ENV=development

# Frontend
REACT_APP_API_URL=http://localhost:4000/graphql
REACT_APP_ENV=development
```

### 4. Initialize Database

Create and seed SQLite database:

```bash
npm run db:init
```

**What it does**:
- Creates `dev.db` (SQLite database file)
- Runs migrations (creates tables: boards, columns, tasks, users)
- Seeds initial data (default board with 3 columns + sample tasks)

**Manual alternative**:
```bash
cd src/backend/database
sqlite3 ../../../dev.db < migrations/001_initial_schema.sql
ts-node seeds/001_seed_initial_data.ts
```

### 5. Start Development Servers

**Option A: Both servers together**

```bash
npm run dev
```

**Option B: Separate terminals**

Terminal 1 (Backend):
```bash
npm run dev:backend
```

Terminal 2 (Frontend):
```bash
npm run dev:frontend
```

**Expected output**:
```
Backend:
🚀 Server ready at http://localhost:4000/graphql

Frontend:
Compiled successfully!
You can now view trello-clone in the browser.
  Local: http://localhost:3000
  On Your Network: http://192.168.x.x:3000
```

### 6. Open Application

Visit: `http://localhost:3000`

You should see:
- Kanban board with 3 columns (Todo, In Progress, Done)
- Sample tasks in each column
- Ability to create new tasks, drag/drop, edit, delete

---

## Development Commands

### Running

```bash
npm run dev              # Start both frontend + backend
npm run dev:backend     # Backend only (http://localhost:4000)
npm run dev:frontend    # Frontend only (http://localhost:3000)
npm start               # Build and start (production)
```

### Testing

```bash
npm test                # Run all tests (watch mode)
npm run test:unit       # Unit tests only
npm run test:integration # Integration tests only
npm run test:coverage   # Coverage report
```

### Code Quality

```bash
npm run lint            # ESLint
npm run format          # Prettier format
npm run type-check      # TypeScript check
```

### Database

```bash
npm run db:init         # Initialize + seed
npm run db:reset        # Drop all tables, reinitialize
npm run db:migrate      # Run pending migrations
```

### Apollo

```bash
npm run graphql:codegen # Generate TypeScript types from schema
```

---

## File-by-File Overview

### Frontend Files (src/frontend/)

**Components**:
- `Board.tsx` — Main board component, layout, 3 columns
- `Column.tsx` — Single column, renders tasks
- `TaskCard.tsx` — Individual task card, handles clicks
- `TaskForm.tsx` — Create/edit form modal
- `Common/` — Reusable: ConfirmDialog, ErrorBoundary, LoadingSpinner

**Services**:
- `apolloClient.ts` — Apollo Client setup, cache, link configuration
- `hooks/useTasks.ts` — `useQuery(GET_TASKS)`, `useMutation(CREATE_TASK)`, etc.
- `hooks/useBoard.ts` — Board queries
- `hooks/useDragDrop.ts` — Drag-drop event handlers
- `queries/taskQueries.ts` — GraphQL `GET_TASKS`, `GET_BOARD`, etc.
- `mutations/taskMutations.ts` — GraphQL `CREATE_TASK`, `UPDATE_TASK`, etc.

**Root**:
- `App.tsx` — Routes (currently just KanbanPage)
- `index.tsx` — React root
- `theme.ts` — MUI theme (colors, typography, breakpoints)

### Backend Files (src/backend/)

**GraphQL**:
- `schema/typeDefs.graphql` — Schema definition (queries, mutations, types)
- `resolvers/` — Implementation per type (Query, Mutation)
- `resolvers/index.ts` — Resolver map exported

**Data**:
- `models/` — TypeScript interfaces (Task, Column, Board, User)
- `services/` — Business logic (taskService, boardService, etc.)
- `database/` — SQLite driver, migrations, seeds

**Server**:
- `server.ts` — Apollo Server setup
- `index.ts` — Start server (port 4000)
- `middleware/errorHandler.ts` — Error formatting

### Testing (tests/)

```
tests/
├── unit/
│   ├── resolvers/taskResolvers.test.ts
│   ├── services/taskService.test.ts
│   └── hooks/useTasks.test.ts
├── integration/
│   ├── taskFlow.test.ts (create → move → delete)
│   └── dragDrop.test.ts
└── e2e/
    └── kanban.e2e.ts (optional: browser automation)
```

---

## GraphQL Playground

After starting the server, visit:

```
http://localhost:4000/graphql
```

**Example Query**:
```graphql
query {
  board(id: "default-board") {
    id
    name
    columns {
      id
      name
      taskCount
      tasks(first: 5) {
        edges {
          node {
            id
            title
            description
            position
          }
        }
      }
    }
  }
}
```

**Example Mutation**:
```graphql
mutation {
  createTask(input: {
    columnId: "col-001"
    title: "My New Task"
    description: "This is a test task"
  }) {
    id
    title
    position
    createdAt
  }
}
```

---

## Common Tasks

### Add a New Frontend Component

1. Create file: `src/frontend/components/MyComponent.tsx`
2. Write component:
   ```typescript
   import { Box } from '@mui/material';
   
   interface MyComponentProps {
     title: string;
   }
   
   export const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
     return <Box>{title}</Box>;
   };
   ```
3. Create test: `src/frontend/components/MyComponent.test.tsx`
4. Import in parent and use

### Add a New Backend Resolver

1. Create resolver in `src/backend/resolvers/myResolver.ts`
2. Add type to `src/backend/schema/typeDefs.graphql`
3. Implement service in `src/backend/services/myService.ts`
4. Register resolver in `src/backend/resolvers/index.ts`
5. Test with GraphQL Playground or in `tests/unit/resolvers/`

### Run a Single Test

```bash
npm test -- taskService.test.ts
npm test -- --testNamePattern="creates task"
```

### Debug Backend

```bash
# In package.json scripts:
node --inspect-brk node_modules/.bin/ts-node src/backend/index.ts

# Then open: chrome://inspect
```

### Check Git Status

```bash
git status
git diff                  # See what changed
git log --oneline         # See commits
```

---

## Troubleshooting

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::4000`

**Fix**:
```bash
# Kill process on port 4000
lsof -ti:4000 | xargs kill -9

# Or use different port:
BACKEND_PORT=4001 npm run dev:backend
```

### Database Locked

**Error**: `database is locked`

**Fix**:
```bash
# Close all connections
npm run db:reset
npm run db:init
```

### Apollo Cache Issues

**Problem**: UI doesn't update after mutation

**Fix**: Add refetchQueries or updateCache in mutation:
```typescript
useMutation(CREATE_TASK, {
  refetchQueries: [{ query: GET_BOARD }]
})
```

### TypeScript Errors

**Error**: `Cannot find module`

**Fix**:
```bash
npm run type-check           # Show all errors
npm run graphql:codegen      # Regenerate types
rm -rf node_modules
npm install
```

---

## Next Steps

1. **Verify Setup**: Create a test task, drag it, edit, delete
2. **Read Spec**: `/specs/001-kanban-board/spec.md`
3. **Explore Code**: Start with `src/frontend/pages/KanbanPage.tsx`
4. **Run Tests**: `npm test`
5. **Check Coverage**: `npm run test:coverage`

---

## Useful Resources

- [React Docs](https://react.dev)
- [Apollo Client Docs](https://www.apollographql.com/docs/react)
- [Material-UI Docs](https://mui.com)
- [GraphQL Docs](https://graphql.org)
- [SQLite Docs](https://www.sqlite.org/docs.html)

## Support

For issues:
1. Check error message and stack trace
2. Review troubleshooting section above
3. Check file exists at expected path
4. Verify `npm install` ran successfully
5. Try `npm run db:reset && npm run db:init`
