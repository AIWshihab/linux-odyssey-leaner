# Linux Odyssey

**From Absolute Beginner to Linux Master**

Linux Odyssey is a fully local, immersive Linux learning platform. It simulates a complete Linux operating system within your browser, wrapped in an RPG-style progression system, visual learning engine, and mastery-tracking backend.

## Features

- **Interactive Terminal Simulator**: A full POSIX-like filesystem, process table, and environment simulation running entirely in the browser.
- **Visual Learning Engine**: Abstract Linux concepts (permissions, processes, memory, networking) rendered as interactive visualizations.
- **RPG Progression**: XP, levels, skill trees, achievements, and ranks.
- **Mastery Engine**: Evidence-based learning with active recall, spaced repetition, and deliberate practice.
- **Quests & Labs**: Real-world troubleshooting scenarios and diagnostic challenges.
- **Spaced Repetition System**: SM-2 algorithm for long-term retention.
- **Fully Local**: No AI APIs, no cloud dependencies, no subscriptions. Runs entirely offline after installation.

## Quick Start

### Docker (Recommended)

```bash
cd linux-odyssey
make build
make up
# Open http://localhost:8080
```

### Native Development

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
npm install
npm run dev -- --port 3000

# Open http://localhost:3000
```

## Project Structure

- `backend/`: FastAPI + SQLAlchemy + SQLite
- `frontend/`: Next.js 14 + TypeScript + TailwindCSS + Framer Motion
- `docker/`: Docker Compose and Nginx configuration
- `docs/architecture/`: Complete system architecture documentation

## Architecture

See `docs/architecture/` for comprehensive documentation covering:

1. System Overview
2. Folder Structure
3. Database Schema
4. API Design
5. Frontend Architecture
6. Backend Architecture
7. Learning Engine
8. Quest Engine
9. Terminal Simulator
10. Skill Tree
11. Lab System
12. Project System
13. Achievement System
14. Mastery Engine
15. Review Engine
16. Analytics Engine
17. Deployment
18. Development Roadmap

## Technology Stack

- **Frontend**: Next.js 14, TypeScript, TailwindCSS, Framer Motion, Zustand, Recharts
- **Backend**: FastAPI, Python, SQLAlchemy, Pydantic
- **Database**: SQLite
- **Deployment**: Docker Compose

## License

MIT
