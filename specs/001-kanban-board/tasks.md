# Tasks: Kanban Board

**Input**: Design documents from `/specs/001-kanban-board/`  
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/  
**Tests**: Test tasks included based on constitution requirement (80%+ coverage, independent, deterministic tests)

**Organization**: Tasks are grouped by user story (US1-US6) to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1-US6)
- Include exact file paths in descriptions
- File paths follow full-stack structure: `src/frontend/` and `src/backend/`

---

## Task Dependency Graph

```
Phase 1: Setup ──────────┐
                         │
Phase 2: Foundational ◄──┘
  (Database, Apollo, MUI theme)
         │
         ├─→ US1 (View Board) ────┐
         │   US2 (Create Task) ────┤
         │   US5 (Drag-Drop) ──────┤─→ Phase 5: Integration & Polish
         │                         │
         ├─→ US3 (Edit Task) ◄────┤
         │   US4 (Delete Task) ◄──┤
         │                         │
         └─→ US6 (Reorder) ◄──────┘
```

**Parallel Opportunities**:
- All backend models (T012-T015) can run in parallel
- All frontend components (T025-T030) can run in parallel
- Tests (T016-T024) can run in parallel within same story phase
- US1, US2, US5 can begin once foundation ready

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for full-stack application

- [x] T001 Create project structure per implementation plan (src/frontend, src/backend, tests/)
- [x] T002 Initialize npm project with package.json: React 18, Node.js, Apollo, MUI, Jest, TypeScript
- [x] T003 [P] Configure TypeScript: tsconfig.json, type checking
- [x] T004 [P] Configure ESLint and Prettier for code quality
- [x] T005 [P] Create .env.example with environment variables (BACKEND_PORT, DATABASE_URL, REACT_APP_API_URL)
- [x] T006 [P] Create .gitignore and initialize git workflows
- [x] T007 [P] Setup Jest configuration for unit and integration tests in jest.config.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Database & Backend Infrastructure

- [x] T008 Create SQLite database setup script in src/backend/database/db.ts (connection pool, file-based storage)
- [x] T009 Create database migrations in src/backend/database/migrations/001_initial_schema.sql (boards, columns, tasks, users tables)
- [x] T010 [P] Create seed script in src/backend/database/seeds/001_seed_initial_data.ts (default board, 3 columns, sample tasks)
- [x] T011 [P] Create database initialization command: npm run db:init (creates tables + seeds data)
- [x] T012 [P] Create data model interfaces in src/backend/models/ (Board.ts, Column.ts, Task.ts, User.ts with TypeScript types)

### Apollo Server Setup

- [x] T013 Create GraphQL type definitions in src/backend/schema/typeDefs.graphql (all queries, mutations, types from contracts/schema.graphql)
- [x] T014 Setup Apollo Server in src/backend/server.ts (middleware, error handling, context)
- [x] T015 [P] Create resolver index in src/backend/resolvers/index.ts (resolver map export)
- [x] T016 [P] Setup error handling middleware in src/backend/middleware/errorHandler.ts (ValidationError, NotFoundError, InternalError)

### Frontend & Apollo Client Setup

- [x] T017 Create Apollo Client setup in src/frontend/services/apolloClient.ts (connection to localhost:4000, cache config, link setup)
- [x] T018 [P] Create MUI theme configuration in src/frontend/theme.ts (colors, typography, breakpoints, spacing)
- [ ] T019 [P] Create base layout structure in src/frontend/App.tsx (React Router setup, theme provider, error boundary)
- [ ] T020 Create React entry point in src/frontend/index.tsx (ReactDOM.createRoot, StrictMode)
- [ ] T021 [P] Create empty page structure in src/frontend/pages/KanbanPage.tsx (placeholder for board)

### Build & Development Scripts

- [ ] T022 [P] Create npm scripts in package.json: dev, dev:backend, dev:frontend, test, lint, format, type-check, db:init, graphql:codegen
- [ ] T023 [P] Configure concurrently and nodemon for parallel dev servers
- [ ] T024 Create .env file from .env.example with local development values

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Project Board (Priority: P1) 🎯 MVP

**Goal**: Display a kanban board with 3 columns and draggable task cards so users see the project at a glance

**Independent Test**: Load application, verify board renders with Todo/In Progress/Done columns, responsive layout works on mobile/tablet/desktop

### Tests for User Story 1 (Test-First - Write BEFORE Implementation)

- [ ] T025 [P] [US1] Unit test: Query resolver for board() in tests/unit/resolvers/boardResolvers.test.ts (mock service, verify board structure)
- [ ] T026 [P] [US1] Unit test: Board component renders columns in tests/unit/components/Board.test.tsx (mock Apollo, verify 3 columns)
- [ ] T027 [P] [US1] Unit test: Column component renders tasks in tests/unit/components/Column.test.tsx (mock tasks array, verify scrolling for >10 items)
- [ ] T028 [P] [US1] Integration test: Full board flow in tests/integration/boardFlow.test.ts (query board, render UI, verify data)
- [ ] T029 [P] [US1] Responsive design test: Board layout stacks on mobile, expands on desktop in tests/integration/responsiveLayout.test.tsx

### Implementation for User Story 1

- [ ] T030 [P] [US1] Implement boardService in src/backend/services/boardService.ts (getBoardWithColumns method using SQLite queries)
- [ ] T031 [P] [US1] Implement columnService in src/backend/services/columnService.ts (getColumnsByBoard, getTaskCount methods)
- [ ] T032 [P] [US1] Implement Board query resolver in src/backend/resolvers/boardResolvers.ts (calls boardService, returns board with columns)
- [ ] T033 [P] [US1] Implement Columns query resolver in src/backend/resolvers/boardResolvers.ts (calls columnService)
- [ ] T034 [US1] Create GraphQL queries in src/frontend/queries/boardQueries.ts (GET_BOARD query with columns and task counts)
- [ ] T035 [P] [US1] Create useBoard hook in src/frontend/services/hooks/useBoard.ts (useQuery(GET_BOARD), loading/error/data states)
- [ ] T036 [P] [US1] Create Board component in src/frontend/components/Board/Board.tsx (uses useBoard hook, renders 3 Column components, responsive Grid layout)
- [ ] T037 [P] [US1] Create Column component in src/frontend/components/Column/Column.tsx (receives column data, renders TaskCard children, handles scrolling for >10 items)
- [ ] T038 [P] [US1] Create TaskCard component in src/frontend/components/TaskCard/TaskCard.tsx (displays title, description, position, MUI Card component)
- [ ] T039 [US1] Integrate Board into KanbanPage in src/frontend/pages/KanbanPage.tsx (renders Board component, error handling)
- [ ] T040 [US1] Add responsive breakpoints to Board component CSS in src/frontend/components/Board/Board.module.css (mobile 320px stacks columns, tablet 768px side-by-side, desktop 1024px full width)
- [ ] T041 [US1] Add logging for board view in src/backend/resolvers/boardResolvers.ts (log query execution time for performance monitoring)

**Checkpoint**: User Story 1 complete - board displays with 3 columns, responsive layout, task cards visible

---

## Phase 4: User Story 2 - Create Task Card (Priority: P1)

**Goal**: Allow users to add new tasks with title and description, persisting to database

**Independent Test**: Click "Add Task", enter title/description, verify task appears in column and persists after page refresh

### Tests for User Story 2 (Test-First)

- [ ] T042 [P] [US2] Unit test: createTask mutation resolver in tests/unit/resolvers/taskResolvers.test.ts (validate inputs, mock service, verify task returned)
- [ ] T043 [P] [US2] Unit test: TaskForm component renders form in tests/unit/components/TaskForm.test.tsx (verify fields: title, description)
- [ ] T044 [P] [US2] Unit test: taskService.createTask in tests/unit/services/taskService.test.ts (validate title non-empty, max 500 chars; description max 5000)
- [ ] T045 [US2] Integration test: Create task flow in tests/integration/taskFlow.test.ts (submit form, verify Apollo cache updated, task appears in column)
- [ ] T046 [US2] Integration test: Data persistence in tests/integration/persistence.test.ts (create task, refresh page, verify task still exists)

### Implementation for User Story 2

- [ ] T047 [P] [US2] Implement taskService in src/backend/services/taskService.ts (createTask, updateTask, deleteTask, getTask, getTasksByColumn methods)
- [ ] T048 [P] [US2] Add validation utility in src/backend/services/taskService.ts (validateTitle: non-empty, max 500; validateDescription: optional, max 5000)
- [ ] T049 [P] [US2] Implement createTask mutation resolver in src/backend/resolvers/taskResolvers.ts (validate input, call taskService.createTask, return created task)
- [ ] T050 [US2] Create GraphQL mutation in src/frontend/mutations/taskMutations.ts (CREATE_TASK with input fields: columnId, title, description)
- [ ] T051 [P] [US2] Create useTasks hook in src/frontend/services/hooks/useTasks.ts (useQuery(GET_TASKS), useMutation(CREATE_TASK), refetch/cache update)
- [ ] T052 [P] [US2] Create TaskForm component in src/frontend/components/TaskForm/TaskForm.tsx (form fields: title, description; submit handler; MUI TextField, Dialog)
- [ ] T053 [P] [US2] Add "Add Task" button to Column component in src/frontend/components/Column/Column.tsx (open TaskForm modal on click)
- [ ] T054 [US2] Implement TaskForm submission in src/frontend/components/TaskForm/TaskForm.tsx (call useTasks.createTask, close modal, refetch board data)
- [ ] T055 [US2] Add form validation in src/frontend/components/TaskForm/TaskForm.tsx (client-side: title required, max 500 chars shown in UI)
- [ ] T056 [US2] Add error handling in TaskForm (display server errors from Apollo, display validation errors)
- [ ] T057 [US2] Add logging for task creation in src/backend/resolvers/taskResolvers.ts and TaskForm (log creation time for performance monitoring)

**Checkpoint**: User Story 2 complete - users can create tasks with title/description, tasks persist across sessions

---

## Phase 5: User Story 5 - Drag and Drop Tasks Between Columns (Priority: P1)

**Goal**: Enable drag-drop of task cards between columns to change project stage, persisting movement

**Independent Test**: Drag task from Todo to In Progress, verify it moves and persists on page refresh

### Tests for User Story 5 (Test-First)

- [ ] T058 [P] [US5] Unit test: moveTask mutation resolver in tests/unit/resolvers/taskResolvers.test.ts (validate inputs, verify task moves to target column, position updated)
- [ ] T059 [P] [US5] Unit test: useDragDrop hook in tests/unit/services/hooks/useDragDrop.test.ts (verify drag handlers, calculate new position)
- [ ] T060 [P] [US5] Unit test: Board component drag-drop handlers in tests/unit/components/Board.test.tsx (verify onDragStart, onDragOver, onDrop called)
- [ ] T061 [US5] Integration test: Drag-drop flow in tests/integration/dragDrop.test.ts (drag task, verify Apollo mutation called, task appears in new column)
- [ ] T062 [US5] Integration test: Drag-drop persistence in tests/integration/persistence.test.ts (drag task, refresh page, verify in new column)

### Implementation for User Story 5

- [ ] T063 [P] [US5] Add moveTask method to taskService in src/backend/services/taskService.ts (update task.column_id, recalculate positions in target column)
- [ ] T064 [P] [US5] Add reorder logic in taskService (handle position shifting to prevent duplicates, float positions for insertion)
- [ ] T065 [P] [US5] Implement moveTask mutation resolver in src/backend/resolvers/taskResolvers.ts (validate taskId and targetColumnId exist, call taskService.moveTask)
- [ ] T066 [US5] Create MOVE_TASK mutation in src/frontend/mutations/taskMutations.ts (input: taskId, targetColumnId, position)
- [ ] T067 [P] [US5] Create useDragDrop hook in src/frontend/services/hooks/useDragDrop.ts (handles drag state, calculates new position based on target)
- [ ] T068 [P] [US5] Add drag-drop event handlers to Board component in src/frontend/components/Board/Board.tsx (onDragStart, onDragOver, onDrop on task cards)
- [ ] T069 [P] [US5] Add drag-drop event handlers to Column component in src/frontend/components/Column/Column.tsx (onDragEnter, onDragLeave for drop zone highlighting)
- [ ] T070 [P] [US5] Install and integrate react-beautiful-dnd or react-dnd library in src/frontend/ (choose one, configure with Apollo)
- [ ] T071 [US5] Implement drag visual feedback in TaskCard and Column components (opacity on drag, highlight drop zone, smooth animations)
- [ ] T072 [US5] Implement optimistic update in useDragDrop hook (update Apollo cache immediately, then call moveTask mutation)
- [ ] T073 [US5] Add error recovery in useDragDrop hook (if mutation fails, revert Apollo cache to previous state)
- [ ] T074 [US5] Add logging for drag-drop operations in src/backend/resolvers/taskResolvers.ts (log move timing for performance)

**Checkpoint**: User Story 5 complete - drag-drop between columns works, changes persist

---

## Phase 6: User Story 3 - Edit Task Card (Priority: P2)

**Goal**: Allow users to modify task title and description

**Independent Test**: Click task, edit title/description, verify changes saved and displayed on card and after refresh

### Tests for User Story 3 (Test-First)

- [ ] T075 [P] [US3] Unit test: updateTask mutation resolver in tests/unit/resolvers/taskResolvers.test.ts (validate inputs, mock service, verify task updated)
- [ ] T076 [P] [US3] Unit test: TaskForm component in edit mode in tests/unit/components/TaskForm.test.tsx (pre-fill fields with existing task data)
- [ ] T077 [US3] Integration test: Edit task flow in tests/integration/taskFlow.test.ts (click task, edit, save, verify update in Apollo cache)
- [ ] T078 [US3] Integration test: Edit persistence in tests/integration/persistence.test.ts (edit task, refresh, verify changes persisted)

### Implementation for User Story 3

- [ ] T079 [P] [US3] Add updateTask method to taskService in src/backend/services/taskService.ts (update title/description, set updated_at timestamp)
- [ ] T080 [P] [US3] Implement updateTask mutation resolver in src/backend/resolvers/taskResolvers.ts (validate inputs, call taskService.updateTask)
- [ ] T081 [US3] Create UPDATE_TASK mutation in src/frontend/mutations/taskMutations.ts (input: id, title, description)
- [ ] T082 [P] [US3] Extend useTasks hook in src/frontend/services/hooks/useTasks.ts (add updateTask mutation, refetch/cache update)
- [ ] T083 [P] [US3] Extend TaskForm component in src/frontend/components/TaskForm/TaskForm.tsx (support edit mode: pre-fill form with existing task data)
- [ ] T084 [P] [US3] Make TaskCard clickable to open TaskForm in edit mode in src/frontend/components/TaskCard/TaskCard.tsx (onClick handler, pass task data to form)
- [ ] T085 [US3] Implement TaskForm submission in edit mode (call useTasks.updateTask instead of createTask)
- [ ] T086 [US3] Add updated_at display to TaskCard in src/frontend/components/TaskCard/TaskCard.tsx (show "Last updated: X minutes ago" format)
- [ ] T087 [US3] Add logging for task edits in src/backend/resolvers/taskResolvers.ts

**Checkpoint**: User Story 3 complete - users can edit task title/description, changes persist

---

## Phase 7: User Story 4 - Delete Task Card (Priority: P2)

**Goal**: Allow users to delete tasks with confirmation dialog to prevent accidents

**Independent Test**: Click delete, confirm, verify task removed from board and doesn't reappear on refresh

### Tests for User Story 4 (Test-First)

- [ ] T088 [P] [US4] Unit test: deleteTask mutation resolver in tests/unit/resolvers/taskResolvers.test.ts (validate taskId exists, call service, return true)
- [ ] T089 [P] [US4] Unit test: ConfirmDialog component in tests/unit/components/ConfirmDialog.test.tsx (verify dialog text, confirm/cancel buttons)
- [ ] T090 [US4] Integration test: Delete task flow in tests/integration/taskFlow.test.ts (click delete, confirm in dialog, verify Apollo cache updated, task removed from column)
- [ ] T091 [US4] Integration test: Delete persistence in tests/integration/persistence.test.ts (delete task, refresh, verify task doesn't reappear)

### Implementation for User Story 4

- [ ] T092 [P] [US4] Add deleteTask method to taskService in src/backend/services/taskService.ts (delete task from database by id)
- [ ] T093 [P] [US4] Implement deleteTask mutation resolver in src/backend/resolvers/taskResolvers.ts (validate taskId, call taskService.deleteTask, return true/false)
- [ ] T094 [US4] Create DELETE_TASK mutation in src/frontend/mutations/taskMutations.ts (input: id)
- [ ] T095 [P] [US4] Extend useTasks hook in src/frontend/services/hooks/useTasks.ts (add deleteTask mutation with refetch)
- [ ] T096 [P] [US4] Create ConfirmDialog component in src/frontend/components/Common/ConfirmDialog.tsx (title, message, confirm/cancel buttons, MUI Dialog)
- [ ] T097 [P] [US4] Add delete button to TaskCard in src/frontend/components/TaskCard/TaskCard.tsx (onClick opens ConfirmDialog)
- [ ] T098 [US4] Implement delete confirmation logic in TaskCard (on confirm, call useTasks.deleteTask, handle errors)
- [ ] T099 [US4] Add logging for task deletions in src/backend/resolvers/taskResolvers.ts

**Checkpoint**: User Story 4 complete - users can delete tasks with confirmation

---

## Phase 8: User Story 6 - Reorder Tasks Within a Column (Priority: P3)

**Goal**: Allow users to prioritize tasks by reordering them within a column

**Independent Test**: Drag task to different position in same column, verify order persists on refresh

### Tests for User Story 6 (Test-First)

- [ ] T100 [P] [US6] Unit test: reorderTask mutation resolver in tests/unit/resolvers/taskResolvers.test.ts (validate taskId and newPosition, verify position updated)
- [ ] T101 [US6] Integration test: Reorder task within column in tests/integration/dragDrop.test.ts (drag within column, verify position updated)
- [ ] T102 [US6] Integration test: Reorder persistence in tests/integration/persistence.test.ts (reorder, refresh, verify order maintained)

### Implementation for User Story 6

- [ ] T103 [P] [US6] Add reorderTask method to taskService in src/backend/services/taskService.ts (update task position within column, handle other tasks' position shifts)
- [ ] T104 [P] [US6] Implement reorderTask mutation resolver in src/backend/resolvers/taskResolvers.ts (validate inputs, call taskService.reorderTask)
- [ ] T105 [US6] Create REORDER_TASK mutation in src/frontend/mutations/taskMutations.ts (input: taskId, newPosition)
- [ ] T106 [P] [US6] Extend useDragDrop hook in src/frontend/services/hooks/useDragDrop.ts (detect same-column drag, call reorderTask instead of moveTask)
- [ ] T107 [US6] Update Column component to track task positions in src/frontend/components/Column/Column.tsx (pass position info for drag-drop calculations)
- [ ] T108 [US6] Add logging for reorder operations in src/backend/resolvers/taskResolvers.ts

**Checkpoint**: User Story 6 complete - users can reorder tasks within columns

---

## Phase 9: Integration & Polish

**Purpose**: Ensure all user stories work together, performance optimization, and final quality checks

### Integration & Cross-Cutting Concerns

- [ ] T109 [P] Run full integration test suite in tests/integration/ (verify all user stories interact correctly)
- [ ] T110 [P] Test responsive layout across all stories (mobile, tablet, desktop for board, columns, cards, forms, dialogs)
- [ ] T111 [P] Test accessibility across all stories (keyboard navigation through board/tasks, tab order, ARIA labels, screen reader compatibility)
- [ ] T112 [P] Add Apollo DevTools extension for debugging client cache
- [ ] T113 [P] Add error boundary to catch React component errors in src/frontend/components/Common/ErrorBoundary.tsx
- [ ] T114 [P] Add loading spinner component in src/frontend/components/Common/LoadingSpinner.tsx (show during data fetch, mutations)
- [ ] T115 [P] Add empty state UI when no tasks in column in src/frontend/components/Column/Column.tsx

### Performance Optimization

- [ ] T116 [P] Implement React.lazy code-splitting in src/frontend/App.tsx (lazy load KanbanPage route)
- [ ] T117 [P] Add Apollo query caching strategies in src/frontend/services/apolloClient.ts (cache-first for board, network-first for real-time data)
- [ ] T118 [P] Optimize database indexes in src/backend/database/migrations/001_initial_schema.sql (ensure column_id, position queries are fast)
- [ ] T119 [P] Add DataLoader to prevent N+1 queries in src/backend/services/dataLoader.ts (batch getTasksByColumnIds)
- [ ] T120 [P] Test performance: Initial load <2s, interactions <300ms, API responses <500ms (use Lighthouse, React DevTools, Apollo DevTools)

### Code Quality & Documentation

- [ ] T121 [P] Run ESLint across all src/ code (npm run lint, fix violations)
- [ ] T122 [P] Run TypeScript type checking (npm run type-check, ensure no errors)
- [ ] T123 [P] Format all code with Prettier (npm run format)
- [ ] T124 [P] Add JSDoc comments to exported functions and components (explain purpose, params, return types)
- [ ] T125 [P] Generate test coverage report (npm run test:coverage, verify 80%+ coverage for business logic)
- [ ] T126 [P] Document setup instructions in SETUP.md (how to clone, install, run, test locally)

### Deployment & DevOps

- [ ] T127 [P] Create production build in package.json (npm run build)
- [ ] T128 [P] Add CI/CD pipeline config (.github/workflows/test.yml: lint, type-check, test on push)
- [ ] T129 Create Docker setup for production (optional: Dockerfile for containerized deployment)
- [ ] T130 Test production build locally (npm run build, verify bundle size <500KB)

**Checkpoint**: MVP complete - all user stories functional, well-tested, performant, documented

---

## Implementation Strategy

### MVP Scope (Phases 1-5 + Critical Polish)

Deliver phases 1-5 (Setup, Foundational, US1-US5) for immediate MVP release:
- ✅ View board (US1)
- ✅ Create tasks (US2)
- ✅ Drag-drop between columns (US5)

**Estimated Effort**: 80-120 hours (full-time 2-3 weeks)

### Phase 2 Additions (Phases 6-8)

After MVP validation, add:
- ✅ Edit tasks (US3)
- ✅ Delete tasks (US4)
- ✅ Reorder tasks (US6)

**Estimated Effort**: 40-60 hours (1-2 weeks)

### Incremental Validation

1. **End of Phase 2 (Foundational)**: Database schema complete, Apollo Server running, frontend can query
2. **End of Phase 3 (US1)**: Board displays with real data from database
3. **End of Phase 4 (US2)**: Users can create tasks
4. **End of Phase 5 (US5)**: Drag-drop fully functional
5. **End of Phase 7 (US4)**: Full CRUD complete
6. **End of Phase 9 (Polish)**: Production-ready MVP

### Parallel Execution Within Phases

**Phase 2 (Foundational)** - Can run in parallel:
- Backend: T008-T015 (Database, Apollo setup)
- Frontend: T017-T024 (Apollo Client, theme, pages)
- DevOps: T022-T024 (Scripts)

**Phase 3 (US1)** - Can run in parallel:
- Tests: T025-T029 (write tests first)
- Backend: T030-T033 (services, resolvers)
- Frontend: T034-T039 (queries, hooks, components)
- Styling: T040-T041 (CSS, responsive)

**Phase 5 (US5)** - Can run in parallel:
- Tests: T058-T062
- Backend: T063-T065 (moveTask implementation)
- Frontend: T066-T074 (drag-drop logic, visual feedback)

---

## Testing Coverage Target

**By End of Phase 9**: 80%+ coverage for business logic

| Component | Coverage Target | Test Count |
|-----------|-----------------|-----------|
| Resolvers (queries/mutations) | 90%+ | 12 tests |
| Services (taskService, boardService, etc.) | 85%+ | 15 tests |
| Hooks (useTasks, useBoard, useDragDrop) | 80%+ | 12 tests |
| React components | 75%+ | 18 tests |
| Integration flows | 90%+ | 8 tests |
| **Total** | **80%+** | **~65 tests** |

**Test Execution**:
- Unit tests: <1s per test (mocked, in-memory)
- Integration tests: <2s per test (in-memory SQLite)
- Full test suite: <2 minutes

---

## Task Summary

- **Total Tasks**: 130 (T001-T130)
- **Phase 1 (Setup)**: 7 tasks
- **Phase 2 (Foundational)**: 17 tasks
- **Phase 3 (US1)**: 17 tasks (5 tests + 12 impl)
- **Phase 4 (US2)**: 14 tasks (5 tests + 9 impl)
- **Phase 5 (US5)**: 17 tasks (5 tests + 12 impl)
- **Phase 6 (US3)**: 13 tasks (4 tests + 9 impl)
- **Phase 7 (US4)**: 12 tasks (4 tests + 8 impl)
- **Phase 8 (US6)**: 8 tasks (3 tests + 5 impl)
- **Phase 9 (Polish)**: 22 tasks

**Parallel Opportunities**: 70+ tasks can run in parallel (marked with [P])

**Critical Path**: T001 → T008-T024 → T030-T074 (sequential phases ensure dependencies met)

---

## Notes

- All file paths use the full-stack structure: `src/frontend/` and `src/backend/`
- Tests are co-located with source code: `[module].test.ts` / `[module].spec.ts` adjacent to `[module].ts`
- Tests must be independent and deterministic (use mocks, in-memory SQLite for testing)
- Tests should run in <1 second each
- TypeScript throughout ensures type safety
- MUI components ensure UI consistency and accessibility
- Performance monitoring built into every phase (logging, metrics)
- Constitution principles (Code Quality, Testing, UX, Performance) enforced at every step
