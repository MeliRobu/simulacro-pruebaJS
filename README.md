# ProjectManager SPA

A single-page application for managing internal company projects, built with Vanilla JavaScript and Vite. Features role-based authentication, session persistence, and a simulated REST API via json-server.

---

## Description

A software company needed an internal tool to manage their projects. This SPA allows a **Manager** to create, edit, and delete projects, while a **Collaborator** can view their assigned projects and update their status. Authentication is handled via a simulated API with predefined users stored in `db.json`.

---

## Technologies

| Tool | Version | Purpose |
|------|---------|---------|
| Vite | ^6.0.0 | Bundler and dev server |
| JavaScript ES6+ | — | Application logic |
| json-server | ^1.0.0 | Simulated REST API |
| concurrently | ^9.0.0 | Run both servers in parallel |
| CSS | — | Styles |

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd SIMULACRO_LOGIN

# 2. Install frontend dependencies
cd vite-project
npm install
```

---

## Running the Project

This project requires **two servers running simultaneously**: the backend (json-server) and the frontend (Vite).

### Option A — Both servers at once (recommended)

```bash
# From vite-project/
npm run start
```

This uses `concurrently` to launch both servers with a single command.

### Option B — Two separate terminals

**Terminal 1 — Backend**
```bash
cd backend
json-server --watch db.json --port 3000
```

**Terminal 2 — Frontend**
```bash
cd vite-project
npm run dev
```

---

## Running JSON Server

The backend runs on `http://localhost:3000` and exposes the following endpoints:

```
GET    /users           → List all users
GET    /projects        → List all projects
POST   /projects        → Create a project
PATCH  /projects/:id    → Update a project
DELETE /projects/:id    → Delete a project
```

---

## Test Users

These users are preloaded in `backend/db.json`:

| Name | Email | Password | Role |
|------|-------|----------|------|
| Manager | manager@test.com | 12345 | manager |
| Collaborator | user@test.com | 12345 | collaborator |

---

## Project Structure

```
SIMULACRO_LOGIN/
├── backend/
│   └── db.json                   # json-server database (users & projects)
└── vite-project/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.js                # Entry point — initializes the router
        ├── style.css              # Global styles
        ├── store/
        │   └── authStore.js       # Session state (localStorage + memory)
        ├── services/
        │   ├── endpoint.js        # Base fetch function + GET helpers
        │   ├── auth.service.js    # Login logic
        │   └── projects.service.js # Projects CRUD
        ├── router/
        │   └── router.js          # Hash-based SPA router with route protection
        └── pages/
            ├── loginView.js       # Login form + events
            ├── managerView.js     # Manager dashboard + full CRUD
            └── collaboratorView.js # Collaborator dashboard + status update
```

---

## Role Permissions

| Action | Manager | Collaborator |
|--------|---------|--------------|
| View all projects | ✅ | ❌ |
| View assigned projects | ✅ | ✅ |
| Create projects | ✅ | ❌ |
| Edit projects | ✅ | ❌ |
| Delete projects | ✅ | ❌ |
| Update project status | ✅ | ✅ (own only) |
| View project details | ✅ | ✅ (own only) |

---

## Technical Decisions

### Hash-based routing with an object map
The router uses `window.location.hash` and a `routes` object (`{ '#/login': renderLogin, ... }`) instead of a chain of `if/else`. This makes adding new routes trivial — just add one line to the object — and keeps the routing logic clean and scalable.

### Layered service architecture
The project separates concerns across three layers:
- `endpoint.js` — raw HTTP communication
- `auth.service.js` / `projects.service.js` — domain-specific logic
- `pages/` — UI rendering and event handling

This means views never call `fetch` directly, making the code easier to test and maintain.

### authStore as single source of truth
`authStore.js` manages both the in-memory variable and `localStorage` in one place. Any part of the app that needs the current user imports from `authStore`, avoiding scattered `localStorage.getItem` calls throughout the codebase.

### Role-based rendering at the router level
Route protection happens in `router.js` before any view renders. If there is no session, the user is redirected to `#/login`. The correct view is then determined by the user's role, not by the URL, which prevents collaborators from accessing manager views by manually changing the hash.