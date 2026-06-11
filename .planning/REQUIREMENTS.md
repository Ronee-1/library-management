# Requirements: Library Management System

## v1 Scope

### Book Catalog (CAT)
- **CAT-01**: Add new book with title, author, ISBN, and quantity.
- **CAT-02**: Edit book details.
- **CAT-03**: Delete a book from the catalog.
- **CAT-04**: Search books by title or author.
- **CAT-05**: View a list of all books with their current availability.

### Member Management (MEM)
- **MEM-01**: Register a new member with name, email, and join date.
- **MEM-02**: Update member information.
- **MEM-03**: View member profile and their borrowing history.
- **MEM-04**: Search members by name or email.

### Lending System (LEN)
- **LEN-01**: Check out a book to a member (if available).
- **LEN-02**: Check in a returned book.
- **LEN-03**: Track due dates and identify overdue items.
- **LEN-04**: Prevent lending if the member has reached a limit (e.g., 5 books).

### System Setup (SET)
- **SET-01**: Initialize monorepo structure for frontend and backend.
- **SET-02**: Configure shared TypeScript types.
- **SET-03**: Setup SQLite database with initial migrations.

## v2 / Future
- User authentication and roles.
- Fine/Penalty calculation for overdue books.
- Email notifications for due dates.
- Book reservations.

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| CAT-01 | Phase 2 | Pending |
| CAT-02 | Phase 2 | Pending |
| CAT-03 | Phase 2 | Pending |
| CAT-04 | Phase 2 | Pending |
| CAT-05 | Phase 2 | Pending |
| MEM-01 | Phase 3 | Pending |
| MEM-02 | Phase 3 | Pending |
| MEM-03 | Phase 3 | Pending |
| MEM-04 | Phase 3 | Pending |
| LEN-01 | Phase 4 | Pending |
| LEN-02 | Phase 4 | Pending |
| LEN-03 | Phase 4 | Pending |
| LEN-04 | Phase 4 | Pending |
| SET-01 | Phase 1 | Pending |
| SET-02 | Phase 1 | Pending |
| SET-03 | Phase 1 | Pending |
