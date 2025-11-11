<!-- 
SYNC IMPACT REPORT
==================
Version Change: N/A (Initial Constitution) → 1.0.0
Principles Created: 4 (Code Quality, Testing Standards, UX Consistency, Performance)
Sections Added: Compliance & Quality Gates, Development Workflow, Governance
Sections Removed: None
Templates Updated: ⚠ PENDING manual review
- .specify/templates/spec-template.md (add Constitution Check section)
- .specify/templates/tasks-template.md (add principle-driven task categories)
- .specify/templates/plan-template.md (add compliance requirements)
Follow-up TODOs: None
===================
-->

# Trello Clone Constitution
<!-- Project governance and engineering principles for the Trello Clone application -->

## Core Principles

### I. Code Quality (NON-NEGOTIABLE)

All code MUST adhere to established style guides and best practices. Code contributions require:
- Consistent naming conventions (camelCase for variables/functions, PascalCase for classes/components)
- Single Responsibility Principle: each function/class handles one concern
- Maximum function length: 50 lines (refactor for clarity if exceeded)
- Eliminate dead code, unused imports, and commented-out code before merge
- Self-documenting code with minimal inline comments; comments explain "why", not "what"

**Rationale**: High code quality reduces cognitive load, decreases debugging time, improves maintainability, and enables confident refactoring across the codebase.

### II. Testing Standards (NON-NEGOTIABLE)

Every feature MUST include comprehensive test coverage:
- Unit tests: minimum 80% code coverage for business logic
- Integration tests: required for cross-module/API interactions and user flows
- Test-first approach: tests written and approved before implementation
- Tests MUST be independent, deterministic, and fast (sub-second preferred)
- Test files co-located with source code; naming convention: `[module].test.ts` or `[module].spec.ts`

**Rationale**: Comprehensive testing enables rapid feature development, prevents regressions, documents expected behavior, and provides confidence for safe refactoring.

### III. User Experience Consistency (NON-NEGOTIABLE)

All user-facing components and interactions MUST maintain visual and behavioral consistency:
- Design system components: all UI elements use centralized component library
- Consistent styling via shared theme/CSS variables (no inline styles)
- Interaction patterns: common workflows follow identical user flows (e.g., create, edit, delete)
- Accessibility compliance: WCAG 2.1 AA minimum; semantic HTML, ARIA attributes, keyboard navigation
- Responsive design: layouts adapt to mobile (320px+), tablet, and desktop breakpoints

**Rationale**: Consistency reduces user cognitive load, enables faster onboarding, builds user trust, and improves conversion and retention metrics.

### IV. Performance Requirements (NON-NEGOTIABLE)

All user interactions and data operations MUST meet defined performance targets:
- Page load: <3 seconds (initial load), <1 second (subsequent navigations)
- Time to interactive: <5 seconds
- API response times: <500ms for standard queries, <2s for heavy operations
- Lazy load components and data; implement pagination for lists >50 items
- Monitor Core Web Vitals; use performance budgets to prevent regression

**Rationale**: Performance directly impacts user satisfaction, SEO rankings, mobile accessibility, and business metrics (bounce rate, conversion).


## Compliance & Quality Gates

Code review MUST verify all four core principles. Pull requests are rejected if:
- Code quality checks fail (linting, formatting); automated tools are authoritative
- Test coverage drops below 80% for new code
- UI/UX changes deviate from design system without documented exception
- Performance regression detected (Core Web Vitals, API response time, bundle size)

All exceptions MUST be documented with explicit rationale and approved by maintainers.

## Development Workflow

1. **Before Implementation**: Write and review tests (Red phase); user approves test scenarios
2. **During Development**: Implement code to pass tests while maintaining quality (Green phase); refactor for clarity (Refactor phase)
3. **Code Review**: Verify principle compliance using this checklist:
   - ✅ Code Quality: Linter passes, naming conventions, no dead code, single responsibility
   - ✅ Testing: 80%+ coverage, tests independent and deterministic, edge cases covered
   - ✅ UX Consistency: Design system components used, responsive, accessible (WCAG 2.1 AA)
   - ✅ Performance: Meets targets; no regressions in load/interactive time or bundle size
4. **Merge**: Constitution compliance verified before merge to main branch

## Governance

This constitution is the source of truth for engineering standards. All PRs, code reviews, and design decisions MUST reference and comply with these principles.

- **Amendment Process**: Changes to constitution require discussion, documentation, and unanimous maintainer approval
- **Versioning Policy**: Follow semantic versioning (MAJOR.MINOR.PATCH)
  - MAJOR: Backward-incompatible principle removal or redefinition
  - MINOR: New principle added or significant guidance expansion
  - PATCH: Clarifications, wording fixes, non-semantic refinements
- **Compliance Review**: Monthly audit of merged code against principles; report deviations and corrective actions

**Version**: 1.0.0 | **Ratified**: 2025-11-11 | **Last Amended**: 2025-11-11
