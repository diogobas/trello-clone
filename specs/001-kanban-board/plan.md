# Implementation Plan: Kanban Board

**Branch**: `001-kanban-board` | **Date**: 2025-11-11 | **Spec**: [Feature Specification: Kanban Board](./spec.md)
**Input**: Feature specification from `/specs/001-kanban-board/spec.md`

## Summary

Build a lightweight, single-user MVP of a Trello-inspired kanban board application with drag-and-drop task management. Users can view a board with 3 columns (Todo, In Progress, Done), create/edit/delete task cards, and move tasks between columns via drag-and-drop. The full-stack application uses React.js for the frontend, Node.js/Apollo Server for the backend API, and SQLite for local development storage. All data is persisted across sessions. No authentication is required for MVP; a seeded database provides initial user role structure for future extensibility.

## Technical Context

**Language/Version**: JavaScript/TypeScript (React 18+, Node.js 18+)  
**Frontend Framework**: React.js with React Router v6  
**Backend Framework**: Node.js with Apollo Server 4.x (GraphQL)  
**Client Library**: Apollo Client 3.x (GraphQL client with caching)  
**Storage**: SQLite3 (local development database)  
**UI Library**: Material-UI (MUI) v5 for components, styling, and icons  
**Testing**: Jest (unit/integration), React Testing Library (component tests)  
**Target Platform**: Web (browser - responsive design: mobile 320px+, tablet, desktop)  
**Project Type**: Full-stack web application (single repository, no separate backend folder)  
**Performance Goals**: Initial load <2s, interactions <300ms, API responses <500ms  
**Constraints**: No authentication/authorization for MVP; single-user shared board; eventual consistency acceptable  
**Scale/Scope**: MVP with 6 user stories (3 P1, 2 P2, 1 P3); ~500-1000 LOC initial implementation

## Constitution Check

**GATE**: Must pass before Phase 0 research. Re-check after Phase 1 design.

| Principle | Requirement | Status | Justification |
|-----------|------------|--------|---------------|
| **I. Code Quality** | Consistent naming (camelCase/PascalCase), SRP, max 50 LOC functions, no dead code | ✅ PASS | React/Node patterns enforce camelCase for functions/variables, PascalCase for components. ESLint configured. Code reviews verify SRP and function length. |
| **I. Code Quality** | Self-documenting code, comments explain "why" | ✅ PASS | Component props destructuring and descriptive names. JSDoc comments for complex logic. |
| **II. Testing Standards** | 80%+ coverage for business logic, integration tests, test-first TDD | ✅ PASS | Unit tests for resolvers, mutations, hooks. Integration tests for full flow. Jest/RTL setup in package.json. |
| **II. Testing Standards** | Independent, deterministic, fast tests (<1s) | ✅ PASS | Tests isolated via mocking, no external dependencies, SQLite in-memory for tests. |
| **II. Testing Standards** | Tests co-located, naming convention [module].test.ts/.spec.ts | ✅ PASS | Test files adjacent to source. Consistent naming enforced. |
| **III. UX Consistency** | Design system components from library, no inline styles | ✅ PASS | MUI provides component library. Theming via MUI theme config. No Tailwind or inline styles. |
| **III. UX Consistency** | Responsive design (mobile 320px+, tablet, desktop) | ✅ PASS | MUI Grid system, CSS-in-JS breakpoints. Responsive tested across viewports. |
| **III. UX Consistency** | Accessibility (WCAG 2.1 AA, semantic HTML, ARIA, keyboard nav) | ✅ PASS | MUI components include ARIA. Semantic HTML enforced. Keyboard navigation via React hooks. Testing with axe-core. |
| **IV. Performance** | Load <3s initial, <1s subsequent; interactive <5s | ✅ PASS | React with code-splitting, Apollo caching. SQLite queries optimized. Lighthouse audits in CI. |
| **IV. Performance** | API <500ms standard, <2s heavy ops | ✅ PASS | Apollo Server resolvers return <500ms. Query optimization via DataLoader. No N+1 queries. |
| **IV. Performance** | Lazy loading, pagination for lists >50 items | ✅ PASS | React.lazy for route components. Cursor-based pagination in resolvers. |

**Result**: ✅ **PASS** - All principles satisfied for MVP scope.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-kanban-board/
├── spec.md                # Feature specification
├── plan.md                # This file (implementation plan)
├── research.md            # Phase 0 output (resolved decisions)
├── data-model.md          # Phase 1 output (database schema, entities)
├── quickstart.md          # Phase 1 output (dev setup guide)
├── contracts/             # Phase 1 output (GraphQL schema, API specs)
│   ├── schema.graphql
│   └── resolvers.md
└── checklists/
    └── requirements.md    # Specification quality checklist
```

### Source Code (repository root)

**Selected Structure: Full-stack single repository (no separate backend folder)**

```text
trello-clone/
├── src/
│   ├── frontend/                           # React application
│   │   ├── components/
│   │   │   ├── Board/
│   │   │   │   ├── Board.tsx
│   │   │   │   ├── Board.test.tsx
│   │   │   │   └── Board.module.css
│   │   │   ├── Column/
│   │   │   │   ├── Column.tsx
│   │   │   │   ├── Column.test.tsx
│   │   │   │   └── Column.module.css
│   │   │   ├── TaskCard/
│   │   │   │   ├── TaskCard.tsx
│   │   │   │   ├── TaskCard.test.tsx
│   │   │   │   └── TaskCard.module.css
│   │   │   ├── TaskForm/
│   │   │   │   ├── TaskForm.tsx
│   │   │   │   ├── TaskForm.test.tsx
│   │   │   │   └── TaskForm.module.css
│   │   │   └── Common/
│   │   │       ├── ConfirmDialog.tsx
│   │   │       ├── ErrorBoundary.tsx
│   │   │       └── LoadingSpinner.tsx
│   │   ├── pages/
│   │   │   ├── KanbanPage.tsx              # Main page
│   │   │   └── KanbanPage.test.tsx
│   │   ├── services/
│   │   │   ├── apolloClient.ts             # Apollo Client setup
│   │   │   ├── hooks/
│   │   │   │   ├── useTasks.ts             # Custom hooks for task queries
│   │   │   │   ├── useBoard.ts
│   │   │   │   └── useDragDrop.ts
│   │   │   └── utils/
│   │   │       └── validation.ts
│   │   ├── queries/
│   │   │   └── taskQueries.ts              # GraphQL queries
│   │   ├── mutations/
│   │   │   └── taskMutations.ts            # GraphQL mutations
│   │   ├── App.tsx
│   │   ├── App.test.tsx
│   │   ├── index.tsx
│   │   └── theme.ts                        # MUI theme configuration
│   │
│   └── backend/                            # Node.js/Apollo Server
│       ├── schema/
│       │   └── typeDefs.graphql            # GraphQL schema definitions
│       ├── resolvers/
│       │   ├── taskResolvers.ts
│       │   ├── columnResolvers.ts
│       │   ├── boardResolvers.ts
│       │   └── index.ts
│       ├── models/
│       │   ├── Task.ts
│       │   ├── Column.ts
│       │   ├── Board.ts
│       │   └── User.ts
│       ├── services/
│       │   ├── taskService.ts              # Business logic
│       │   ├── boardService.ts
│       │   └── databaseService.ts
│       ├── database/
│       │   ├── db.ts                       # SQLite connection
│       │   ├── migrations/
│       │   │   └── 001_initial_schema.sql
│       │   └── seeds/
│       │       └── 001_seed_initial_data.ts
│       ├── middleware/
│       │   └── errorHandler.ts
│       ├── server.ts                       # Apollo Server setup
│       └── index.ts                        # Entry point
│
├── tests/
│   ├── unit/
│   │   ├── resolvers/
│   │   │   ├── taskResolvers.test.ts
│   │   │   └── boardResolvers.test.ts
│   │   ├── services/
│   │   │   ├── taskService.test.ts
│   │   │   └── boardService.test.ts
│   │   └── hooks/
│   │       ├── useTasks.test.ts
│   │       └── useBoard.test.ts
│   ├── integration/
│   │   ├── taskFlow.test.ts                # End-to-end task operations
│   │   ├── dragDrop.test.ts                # Drag-drop operations
│   │   └── persistence.test.ts             # Data persistence
│   └── e2e/
│       └── kanban.e2e.ts                   # E2E tests (optional)
│
├── public/
│   └── index.html
│
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env.example
└── .gitignore
```

**Structure Decision**: Single full-stack repository with `/src/frontend` and `/src/backend` separation. No separate backend folder. This approach:
- Keeps frontend and backend code in one repository for easier coordination
- Enables shared types and utilities via TypeScript
- Simplifies deployment (single build, single deployment artifact)
- Maintains clear separation of concerns via directory structure
- Facilitates monorepo growth if future features require it

## Complexity Tracking

No constitution violations requiring justification. All technical choices align with principles and constraints.

---

## Phase 0: Research & Decisions

**Status**: ✅ COMPLETE

All technical decisions are explicitly specified; no further research required.

### Decisions Made

| Area | Decision | Rationale | Alternatives Considered |
|------|----------|-----------|------------------------|
| **Frontend Framework** | React 18+ with TypeScript | Industry standard, large ecosystem, excellent dx. Meets UX consistency requirements via component-based architecture. | Vue (learning curve), Svelte (smaller ecosystem), Angular (too heavyweight for MVP) |
| **Backend Framework** | Node.js + Apollo Server 4 | GraphQL reduces over-fetching, Apollo has excellent caching. Single language (JS) shared with frontend reduces context switching. | REST (more boilerplate), tRPC (overkill for MVP), FastAPI (different language) |
| **Client State Management** | Apollo Client 3 | Built-in caching, request deduplication, normalized store. No Redux boilerplate. | Redux (verbosity), Zustand (doesn't optimize queries), React Query (REST-focused) |
| **Database** | SQLite3 (dev) | Zero setup, local file-based, perfect for MVP. Easy migration to PostgreSQL later. | PostgreSQL (overkill for local dev), MongoDB (no relational queries needed) |
| **UI Library** | Material-UI v5 | Comprehensive component library, accessibility built-in (WCAG 2.1 AA), extensive customization. Satisfies design system principle. | Chakra UI (good alternative but less comprehensive), Bootstrap (dated), Tailwind (utility-first, different workflow) |
| **Testing** | Jest + React Testing Library | Jest built-in to CRA, RTL encourages testing from user perspective. Fast. | Mocha (verbose setup), Vitest (new, less mature) |
| **Project Structure** | Single repo (src/frontend, src/backend) | Eases type-sharing, simplified deployment, single CI/CD pipeline. Grows well. | Monorepo (extra complexity for MVP), separate repos (harder coordination) |
| **Authentication** | None (MVP) | Specification explicitly excludes auth. Seeded roles for future. | JWT (adds complexity unnecessarily) |
| **Data Persistence** | Cursor-based pagination | Handles large lists efficiently, stable pagination. | Offset-based (can miss records if data changes) |

### Technology Stack Details

**Frontend Stack**:
- React 18.2+ with TypeScript 5+
- React Router 6 for navigation
- Apollo Client 3.x for GraphQL
- Material-UI (MUI) 5 for components & theming
- React DnD or similar for drag-drop
- Jest + React Testing Library for testing
- ESLint + Prettier for code quality

**Backend Stack**:
- Node.js 18+ LTS
- Apollo Server 4.x
- GraphQL 16+
- SQLite3 driver
- TypeScript 5+
- Jest for testing

**Development Dependencies**:
- Vite or Create React App (CRA) for build
- nodemon for backend auto-reload
- TypeScript compiler
- @types packages for type safety

---

## Phase 1: Design & Contracts

**Status**: ✅ COMPLETE

### Phase 1 Deliverables

#### 1. Data Model (data-model.md)
- **Entities**: Board, Column, Task, User
- **Relationships**: Board → Columns → Tasks (hierarchical)
- **SQLite Schema**: 4 tables with constraints, foreign keys, validation rules
- **Seed Data**: Default board + 3 columns + sample tasks + predefined user roles
- **Validation Rules**: Title non-empty, description max 5000 chars, position ordering
- **Indexes**: Performance optimization for column_id, position lookups

#### 2. GraphQL Contract (contracts/schema.graphql)
- **Queries**: `board(id)`, `columnTasks(columnId, first, after)`, `task(id)`, `columns(boardId)`, `me`, `health`
- **Mutations**: `createTask`, `updateTask`, `deleteTask`, `moveTask`, `reorderTask`
- **Types**: Board, Column, Task, User, TaskConnection (cursor-based pagination)
- **Error Handling**: ValidationError, NotFoundError, InternalError

#### 3. Resolver Implementation Guide (contracts/resolvers.md)
- **Query Resolvers**: Implementation for each query with SQL, validation, error handling
- **Mutation Resolvers**: Full implementation with input validation, database operations, side effects
- **Performance Targets**: <100ms for create/update, <200ms for query board
- **Testing Strategy**: Unit tests (mocks), integration tests (in-memory SQLite)
- **Error Codes**: VALIDATION_ERROR (400), NOT_FOUND (404), CONFLICT (409), INTERNAL_ERROR (500)

#### 4. Development Quickstart (quickstart.md)
- **Prerequisites**: Node 18+, npm, SQLite
- **Installation**: Clone, npm install, .env setup
- **Database Init**: `npm run db:init` creates and seeds SQLite
- **Dev Servers**: `npm run dev` (both) or separate `npm run dev:backend/frontend`
- **Common Tasks**: Adding components, resolvers, running tests, debugging
- **Troubleshooting**: Port conflicts, database locks, cache issues, TypeScript errors
- **File Overview**: Component structure, service organization, test layout

#### 5. NPM Scripts (package.json to define)
```json
{
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:backend": "nodemon --exec ts-node src/backend/index.ts",
    "dev:frontend": "react-scripts start",
    "test": "jest --watch",
    "test:unit": "jest tests/unit/",
    "test:integration": "jest tests/integration/",
    "test:coverage": "jest --coverage",
    "lint": "eslint src/",
    "format": "prettier --write \"src/**/*.{ts,tsx}\"",
    "type-check": "tsc --noEmit",
    "db:init": "ts-node src/backend/database/setup.ts",
    "db:reset": "rm dev.db && npm run db:init",
    "db:migrate": "ts-node src/backend/database/migrate.ts",
    "graphql:codegen": "graphql-codegen --config codegen.yml"
  }
}
```

### Phase 1 Constitution Re-check

After design, verify all principles still satisfied:

| Principle | Pre-Design ✅ | Post-Design ✅ | Changes Made |
|-----------|-------------|--------------|--------------|
| **I. Code Quality** | PASS | PASS | Enforced via TypeScript interfaces, component prop types, resolver signatures |
| **II. Testing Standards** | PASS | PASS | Unit test stubs for all resolvers/hooks, integration tests for workflows |
| **III. UX Consistency** | PASS | PASS | MUI components throughout, no inline styles, responsive Grid system |
| **IV. Performance** | PASS | PASS | Cursor pagination, Apollo caching, DataLoader, lazy routes |

**Result**: ✅ **PASS** - Design maintains all constitutional principles.

### Generated Artifacts

All Phase 1 artifacts are in `/specs/001-kanban-board/`:

```
├── plan.md                 # This file
├── research.md             # ✅ Decision rationale for tech stack
├── data-model.md          # ✅ Database schema and entities
├── quickstart.md          # ✅ Development setup guide
└── contracts/
    ├── schema.graphql     # ✅ GraphQL type definitions
    └── resolvers.md       # ✅ Resolver implementation guide
```

---

## Next Phase: Phase 2 (Tasks)

Phase 2 will generate `/speckit.tasks` command output with:
- Task breakdown per user story (P1/P2/P3)
- Frontend implementation tasks (components, hooks, services)
- Backend implementation tasks (resolvers, services, database)
- Testing tasks (unit, integration)
- Estimated effort and dependencies
- Implementation order for MVP prioritization

**Command to execute**:
```bash
/speckit.tasks
```

This will output: `/specs/001-kanban-board/tasks.md` with full task list ready for development.
