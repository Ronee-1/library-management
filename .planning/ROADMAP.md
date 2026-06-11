# Roadmap: Library Management System

## Phases

- [ ] **Phase 1: Foundation** - Initialize project structure, database, and shared types.
- [ ] **Phase 2: Book Catalog** - CRUD operations and search for library books.
- [ ] **Phase 3: Member Management** - Register and manage library members.
- [ ] **Phase 4: Lending System** - Core checkout/checkin logic and overdue tracking.
- [ ] **Phase 5: Polish & Integration** - UI refinement and end-to-end verification.

## Phase Details

### Phase 1: Foundation
**Goal**: Establish the technical foundation and shared infrastructure.
**Depends on**: Nothing
**Requirements**: SET-01, SET-02, SET-03
**Success Criteria** (what must be TRUE):
  1. Monorepo structure is initialized with frontend and backend packages.
  2. Backend API responds to health check and connects to SQLite.
  3. Shared TypeScript interfaces define the core data models.
**Plans**:
  - [ ] 01-01-PLAN.md: Workspace & Shared Foundation
  - [ ] 01-02-PLAN.md: Backend Skeleton & Database
  - [ ] 01-03-PLAN.md: Frontend Skeleton & Root Wiring

### Phase 2: Book Catalog
**Goal**: Enable librarians to manage the library's assets.
**Depends on**: Phase 1
**Requirements**: CAT-01, CAT-02, CAT-03, CAT-04, CAT-05
**Success Criteria** (what must be TRUE):
  1. Librarian can add, edit, and delete books via the UI.
  2. Books are displayed in a searchable list with real-time status (available/loaned).
**Plans**: TBD
**UI hint**: yes

### Phase 3: Member Management
**Goal**: Enable librarians to manage the library's patrons.
**Depends on**: Phase 1
**Requirements**: MEM-01, MEM-02, MEM-03, MEM-04
**Success Criteria** (what must be TRUE):
  1. Librarian can register members and update their information.
  2. Librarian can view a member's borrowing history.
**Plans**: TBD
**UI hint**: yes

### Phase 4: Lending System
**Goal**: Orchestrate the core lending and return process.
**Depends on**: Phase 2, Phase 3
**Requirements**: LEN-01, LEN-02, LEN-03, LEN-04
**Success Criteria** (what must be TRUE):
  1. Librarian can issue a loan, reducing book quantity or marking as unavailable.
  2. Librarian can mark a book as returned.
  3. System prevents checkout if member has 5 or more active loans.
  4. System displays a list of overdue books based on a fixed lending period (e.g., 14 days).
**Plans**: TBD
**UI hint**: yes

### Phase 5: Polish & Integration
**Goal**: Ensure the system is user-friendly and ready for local use.
**Depends on**: Phase 4
**Requirements**: (Consolidation)
**Success Criteria** (what must be TRUE):
  1. UI is responsive and follows a consistent design language.
  2. Error states (e.g., book not found, member at limit) are handled gracefully with user feedback.
  3. The application can be started with a single command.
**Plans**: TBD
**UI hint**: yes

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 0/3 | Planning complete | - |
| 2. Book Catalog | 0/2 | Not started | - |
| 3. Member Management | 0/2 | Not started | - |
| 4. Lending System | 0/4 | Not started | - |
| 5. Polish & Integration | 0/3 | Not started | - |
