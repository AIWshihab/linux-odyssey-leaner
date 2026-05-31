# Linux Odyssey — System Architecture Overview

## 1. System Purpose
Linux Odyssey is a local-first, immersive Linux learning platform. It simulates a Linux operating system within a browser, wrapped in an RPG-style progression system, visual learning engine, and mastery-tracking backend.

## 2. Core Principles
- **Local-Only**: No external AI APIs, no cloud dependencies, no subscriptions.
- **Simulator-First**: The terminal is a JavaScript/TypeScript simulator, not a real shell.
- **Visual-First**: Abstract concepts (permissions, processes, memory) are rendered as interactive visualizations.
- **Mastery-Gated**: Learners cannot progress until objective mastery criteria are met.
- **Evidence-Based**: Active recall, spaced repetition, deliberate practice, and flow-state design drive every interaction.

## 3. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (Next.js)                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │   Terminal  │ │ Visualizer  │ │   RPG / Skill Tree  │   │
│  │  Simulator  │ │   Engine    │ │      Interface      │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │  Quest Lab  │ │  Sandbox    │ │  Review / SRS       │   │
│  │   Engine    │ │   Mode      │ │      Drill          │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP (localhost)
┌──────────────────────────▼──────────────────────────────────┐
│                    SERVER (FastAPI)                         │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │   Lesson    │ │   Quest     │ │   Mastery Engine    │   │
│  │   Service   │ │   Service   │ │   (Progression)     │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │   Review    │ │  Analytics  │ │   Lab Scenario      │   │
│  │   Engine    │ │   Service   │ │     Generator       │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │ SQLAlchemy
┌──────────────────────────▼──────────────────────────────────┐
│              DATABASE (SQLite — local file)                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │   Users /   │ │  Lessons /  │ │   Progress /        │   │
│  │   Profiles  │ │   Quests    │ │   Achievements      │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │   Review    │ │  Analytics  │ │   Lab / Project     │   │
│  │   Schedule  │ │   Events    │ │     States          │   │
│  └─────────────┘ └─────────────┘ └─────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## 4. Technology Justifications

| Layer | Tech | Why |
|-------|------|-----|
| Frontend | Next.js 14 (App Router) | SSR for fast initial paint, file-based routing, React Server Components for data fetching |
| Frontend | TypeScript | Type safety across a large codebase |
| Frontend | TailwindCSS | Utility-first, rapid UI development, dark-mode support |
| Frontend | Framer Motion | Complex animations for visualizations and transitions |
| Frontend | Zustand | Lightweight global state, no boilerplate |
| Frontend | Recharts | Charting for analytics and skill progress |
| Backend | FastAPI | High-performance Python, auto-generated OpenAPI docs, Pydantic integration |
| Backend | SQLAlchemy 2.0 | Modern ORM, SQLite support, async-compatible |
| Database | SQLite | Zero-config, portable, file-based — ideal for local-first |
| Container | Docker | Single-command deployment, reproducible environment |

## 5. Security Model
- **Local-only**: No network exposure required. Backend binds to `127.0.0.1`.
- **No passwords**: Authentication is local-profile based (username + optional local passphrase).
- **Sandboxed simulator**: Terminal simulator runs in browser; no real shell execution.
- **Lab isolation**: Labs use pre-scribed simulator states, not real system modifications.

## 6. Performance Targets
- First Contentful Paint (FCP): < 1.5s
- Time to Interactive (TTI): < 3s
- Terminal latency: < 50ms per keystroke
- Animation frame rate: 60fps for all visualizations
- Backend API response: < 100ms p99 for all reads

## 7. Data Flow
1. **Lesson Start**: Client requests lesson payload → Backend validates mastery prerequisites → Returns lesson content, simulator initial state, and quest objectives.
2. **Interaction**: Terminal simulator runs client-side. Significant events (command executed, quest completed, mistake made) are streamed to the backend.
3. **State Sync**: Periodic checkpoints sync simulator filesystem state, quest progress, and analytics events to the backend.
4. **Mastery Check**: Upon lesson completion, client sends mastery evidence. Backend evaluates against rubric and unlocks next nodes.
5. **Review Trigger**: SRS engine schedules review items. Client polls or uses SSE for review notifications.

## 8. Module Boundaries
- **Client Simulator**: Pure TypeScript, no backend dependency during active use.
- **Visualizer Engine**: Canvas/WebGL-based, data-driven from lesson configs.
- **Backend Services**: Stateless except for database. No in-memory session state.
- **Database**: Single SQLite file. No migrations required for end-user installs.
