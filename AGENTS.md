# Linux Odyssey — Agent Guidelines

## Project Context
Linux Odyssey is a local-first immersive Linux learning platform built with Next.js (frontend) and FastAPI (backend). All content is pedagogically designed with evidence-based learning science.

## Coding Conventions

### Backend (Python)
- Use SQLAlchemy 2.0 style with `Mapped[]` types when possible.
- Services are modules of functions, not classes.
- Engines contain pure, stateless algorithmic logic.
- All endpoints return a standardized envelope: `{ success: bool, data?: any, error?: { code, message } }`.
- Use Pydantic v2 for all request/response validation.

### Frontend (TypeScript)
- Use strict TypeScript with explicit return types on hooks and utilities.
- Zustand stores are co-located in `stores/`.
- Components are functional, using hooks.
- Tailwind classes use `cn()` utility from `lib/utils.ts`.
- Color tokens reference CSS variables in `globals.css`.

### Terminal Simulator
- The simulator runs entirely client-side in `components/terminal/Simulator.ts`.
- New commands are added to the `executeCommand` switch statement.
- Every command must return `stdout`, `stderr`, `exitCode`, and optionally `explanation`.
- Mistakes should be caught and explained pedagogically.

## Content Guidelines
- Lessons follow the 10-stage structure: Story, Visual, Practice, Challenge, Quiz, Mastery.
- Quests must teach real-world diagnostic skills.
- All content is localizable in structure (though v1 is English-only).

## Testing
- Backend: `pytest` with `TestClient` and in-memory SQLite.
- Frontend: Use `npm run lint` before committing.

## Deployment
- Docker Compose is the canonical deployment method.
- Backend and frontend are separate containers behind Nginx.
- SQLite data persists in a Docker volume.
