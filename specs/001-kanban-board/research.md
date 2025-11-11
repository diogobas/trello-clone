# Research: Kanban Board Implementation

**Feature**: Kanban Board (001-kanban-board)  
**Phase**: Phase 0  
**Date**: 2025-11-11  
**Status**: ✅ Complete

## Executive Summary

All technical decisions are explicitly specified in the user requirements. No clarifications were needed. This document formalizes the chosen technology stack and rationale for implementation.

---

## 1. Frontend Framework Decision

**Decision**: React 18+ with TypeScript

**Rationale**:
- Industry standard for web UIs with proven scalability
- Component-based architecture aligns with UX Consistency principle (design system)
- Rich ecosystem of libraries (Router, Apollo, MUI)
- Excellent developer experience with TypeScript
- Strong testing infrastructure (Jest, RTL)
- Performance characteristics meet <2s load time goal with code-splitting

**Alternatives Considered**:
- **Vue 3**: Smaller learning curve, simpler syntax. Rejected: Less ecosystem depth for drag-drop, smaller job market
- **Svelte**: Smaller bundle size, compiler-based. Rejected: Smaller ecosystem for production-grade features
- **Angular**: Full framework with batteries. Rejected: Too heavyweight for MVP, steep learning curve, boilerplate

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 2. Backend Framework Decision

**Decision**: Node.js + Apollo Server 4.x (GraphQL)

**Rationale**:
- GraphQL reduces over-fetching and under-fetching (improved performance <500ms queries)
- Apollo Server has excellent error handling and subscriptions support
- Single language stack (JavaScript/TypeScript) with frontend reduces context switching
- Strong typing with GraphQL schema + TypeScript
- Built-in query complexity analysis prevents performance issues
- Familiar ecosystem for JavaScript developers

**Alternatives Considered**:
- **REST API**: Simple, familiar. Rejected: More boilerplate for CRUD, harder to optimize queries
- **tRPC**: End-to-end type safety. Rejected: Overkill for MVP, adds unnecessary complexity
- **FastAPI (Python)**: Fast, async. Rejected: Breaks single-language strategy, adds deployment complexity

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 3. Client State Management Decision

**Decision**: Apollo Client 3 (no Redux/Zustand)

**Rationale**:
- Automatic cache management; queries deduplicated
- Normalized cache prevents data inconsistencies
- No Redux boilerplate (actions, reducers, middleware)
- Built-in optimistic updates for better UX
- `useQuery`, `useMutation` hooks are simple and intuitive
- Apollo DevTools provide excellent debugging

**Alternatives Considered**:
- **Redux + Redux Thunk**: Verbose, lots of boilerplate. Rejected: Redux-like caching already in Apollo
- **Zustand**: Lightweight store. Rejected: Doesn't optimize GraphQL queries, must duplicate cache logic
- **React Query (TanStack Query)**: REST-focused. Rejected: Apollo Client is purpose-built for GraphQL

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 4. Database Decision

**Decision**: SQLite3 for local development

**Rationale**:
- Zero setup; no external service to run
- File-based, perfect for local dev; easy to include in git for seeding
- Sufficient for MVP (single user, small dataset)
- Easy migration to PostgreSQL in production (same SQL dialects mostly)
- Fast query performance for this scale
- Built-in transaction support ensures data consistency

**Alternatives Considered**:
- **PostgreSQL**: Production-grade. Rejected: Overkill for local dev MVP, requires container/service
- **MongoDB**: Document-based. Rejected: Relational queries needed (task-to-column mapping), unnecessary complexity
- **In-memory (no persistence)**: Fast testing. Rejected: Spec requires data persistence across sessions

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 5. UI Library Decision

**Decision**: Material-UI (MUI) v5

**Rationale**:
- Comprehensive component library (Button, Dialog, Card, TextField, Grid, etc.)
- Excellent accessibility built-in (WCAG 2.1 AA compliance)
- Theming system allows consistent branding (satisfies UX Consistency principle)
- Icon library included (@mui/icons-material)
- CSS-in-JS via `@emotion/react` for scoped styling
- Large community and excellent documentation
- Responsive Grid system for mobile-first design

**Alternatives Considered**:
- **Chakra UI**: Simpler API, good accessibility. Rejected: Less comprehensive component library, smaller icon set
- **Bootstrap 5**: Familiar, lightweight. Rejected: Dated design, less customization, vanilla CSS (not integrated with React)
- **Tailwind CSS**: Utility-first, very popular. Rejected: Different paradigm (utility classes), harder to ensure consistency

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 6. Testing Framework Decision

**Decision**: Jest + React Testing Library

**Rationale**:
- Jest built into Create React App; minimal setup
- RTL enforces testing from user perspective (not implementation details)
- Fast execution (<1s per test)
- Excellent coverage reporting
- Snapshot testing for UI regression detection
- GraphQL testing via `@apollo/client/testing` for Apollo mocks

**Alternatives Considered**:
- **Mocha + Chai**: Verbose setup, requires separate assertion library. Rejected: Jest is batteries-included
- **Vitest**: Faster (Vite-based), good alternative. Rejected: Newer, less mature than Jest

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 7. Project Structure Decision

**Decision**: Single repository with `/src/frontend` and `/src/backend` structure

**Rationale**:
- User explicitly requested "Do not create separate backend folder"
- Eases TypeScript type-sharing between frontend and backend
- Single `package.json` for dependencies (easier to manage versions)
- Single CI/CD pipeline (one build, one deploy)
- Simpler git history (one repo)
- Grows well for future features
- Cleaner mental model for developers

**Alternatives Considered**:
- **Separate backend and frontend repos**: Clean separation. Rejected: User requirement explicitly against it
- **Monorepo (pnpm workspaces, turborepo)**: Scalable. Rejected: Unnecessary complexity for MVP
- **Backend in separate folder (no src/)**: Simple. Rejected: Less clear semantic separation, harder to scale

**Decision Quality**: Confirmed directly by user tech stack specification.

---

## 8. Authentication Decision

**Decision**: None for MVP (no user authentication/authorization)

**Rationale**:
- Specification explicitly excludes authentication
- Single shared board for all users
- Database seeds with predefined user roles for future extensibility
- Reduces complexity, faster MVP delivery
- Can be added post-MVP without major refactoring

**Alternatives Considered**:
- **JWT tokens**: Adds complexity unnecessarily for MVP. Rejected: Specification doesn't require it
- **Session-based auth**: Still unnecessary. Rejected: Specification doesn't require it

**Decision Quality**: Confirmed directly by specification and user requirements.

---

## 9. Data Persistence Strategy

**Decision**: Cursor-based pagination for task lists

**Rationale**:
- Handles large task lists without performance degradation
- Stable pagination (new items added don't shift pagination boundaries)
- Works well with GraphQL `after`/`before` cursors
- Typical Trello-style pagination

**Alternatives Considered**:
- **Offset-based pagination**: Simple. Rejected: Can miss records if data changes between requests
- **Infinite scroll**: UX concern. Rejected: Not specified, adds complexity

**Decision Quality**: Industry best practice.

---

## 10. Drag-and-Drop Implementation

**Decision**: React DnD or react-beautiful-dnd (exact library deferred to quickstart)

**Rationale**:
- Battle-tested libraries with accessibility support
- Handle complex drag-drop scenarios (reordering within column, moving between columns)
- Integrate with Apollo mutations for data consistency
- Optimistic updates for smooth UX

**Alternatives Considered**:
- **Native HTML5 Drag-Drop API**: Low-level, verbose. Rejected: React libraries provide better DX
- **Custom implementation**: Risky, accessibility issues. Rejected: Existing libraries solve this

**Decision Quality**: Industry best practice.

---

## 11. Performance Optimization Strategy

**Decision**: Code-splitting, Apollo caching, DataLoader for N+1 prevention

**Rationale**:
- React.lazy() for route-based code splitting
- Apollo Client automatic caching reduces API calls
- DataLoader on backend prevents N+1 queries
- Image lazy-loading via native `loading="lazy"`
- Meets <2s initial load, <500ms API response targets

**Monitoring**:
- Lighthouse CI for performance regression detection
- Apollo DevTools for query analysis
- New Relic or similar APM (future)

**Decision Quality**: Aligns with Performance principle in constitution.

---

## 12. Data Model Overview

**Entities** (detailed in data-model.md):
- **Board**: Container for columns
- **Column**: Represents a project stage (Todo, In Progress, Done)
- **Task**: Individual task with title, description, status
- **User**: Role structure (future auth layer)

**Relationships**:
- Board → Columns (1:many)
- Column → Tasks (1:many)
- Task → Column (many:1)

---

## Conclusion

All technical decisions are aligned with:
1. ✅ User-specified tech stack (React, Node, Apollo, MUI, SQLite)
2. ✅ Project Constitution (Code Quality, Testing, UX, Performance principles)
3. ✅ Specification requirements (responsive, accessible, performant)
4. ✅ Industry best practices

**Next Phase**: Phase 1 (Design & Contracts) - generate data-model.md, GraphQL schema, quickstart.md
