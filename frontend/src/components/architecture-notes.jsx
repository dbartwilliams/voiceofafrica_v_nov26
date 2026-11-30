// =======================================================
// Project Architecture Notes (React + TanStack + Express)
// File: architecture-notes.jsx
// =======================================================

/*
========================
BIG PICTURE
========================

UI (React Components)
  |
  v
TanStack Queries / Mutations
  |
  v
API Helpers (Axios / Fetch)
  |
  v
Express Routes
  |
  v
Controllers
  |
  v
Models (Mongoose)
  |
  v
Database


========================
API HELPERS (READ + WRITE)
========================

Location:
  /tanstack/api/

Purpose:
- Pure HTTP helpers
- NO React
- NO state
- NO caching
- Just request + response

Examples:
- getAllBlogs()
- getBlogBySlug(slug)
- createBlog(data)
- updateBlog(slug, data)
- deleteBlog(slug)

These are reusable everywhere.


========================
TANSTACK QUERIES (READ)
========================

Location:
  /tanstack/queries/

Purpose:
- Fetch data
- Cache it
- Keep UI in sync with backend
- Used mainly for PUBLIC / READ views

Example:
useQuery({
  queryKey: ["blogs"],
  queryFn: getAllBlogs
})

Used for:
- Blog lists
- Single blog pages
- Categories
- Public pages


========================
TANSTACK MUTATIONS (WRITE)
========================

Purpose:
- Change data (CREATE / UPDATE / DELETE)
- Invalidate cached queries
- Keep UI fresh automatically

Example:
useMutation({
  mutationFn: updateBlog,
  onSuccess: () => {
    queryClient.invalidateQueries(["blogs"]);
  }
})

Used for:
- Admin panels
- Edit forms
- Dashboards


========================
WHY SEPARATE API & QUERIES?
========================

API helpers:
- KNOW how to talk to the server

Queries / Mutations:
- KNOW how to manage server state in React

This separation:
- Makes code cleaner
- Easier to debug
- Easier to scale
- Easier to test


========================
BACKEND FLOW
========================

Frontend Mutation →
API Helper →
Express Route →
Controller →
Model →
Database →
Response →
TanStack invalidates cache →
UI updates automatically


========================
MENTAL RULES
========================

- API helpers do NOT import React
- Queries do NOT contain business logic
- Components do NOT call axios directly
- Controllers do NOT know about frontend
- Default categories (e.g. Uncategorised) are protected in backend


========================
FINAL TAKEAWAY
========================

Queries = READ
Mutations = WRITE
API helpers = HTTP only

Everything else builds on this foundation.
*/

export default function ArchitectureNotes() {
  return null; // This file is for notes only
}
