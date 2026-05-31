# Linux Odyssey — Development Roadmap & Implementation Plan

## Phase 1: Foundation (Weeks 1-3)
**Goal**: A runnable skeleton with auth, database, and a basic terminal.

### Backend
- [ ] FastAPI project scaffold with config, security, dependencies
- [ ] SQLite database setup with SQLAlchemy models
- [ ] Alembic migrations
- [ ] Auth endpoints (register, login, JWT)
- [ ] User/Profile endpoints
- [ ] Seed script for World 1 content

### Frontend
- [ ] Next.js project scaffold with Tailwind, shadcn/ui
- [ ] Theme setup (dark mode, cyber colors)
- [ ] Zustand stores (user, game, terminal)
- [ ] Basic layout (GameShell, Sidebar, TopBar)
- [ ] Terminal simulator core (parser, filesystem, 10 basic commands)
- [ ] API client with JWT handling

### DevOps
- [ ] Docker Compose setup
- [ ] Makefile with `make dev`, `make build`, `make test`

## Phase 2: Learning Core (Weeks 4-6)
**Goal**: First lesson playable end-to-end.

### Backend
- [ ] Lesson service + endpoints
- [ ] Progress tracking
- [ ] Mastery engine v1
- [ ] Command history logging
- [ ] Analytics event ingestion

### Frontend
- [ ] Lesson player UI (story, visual, practice, challenge, quiz, mastery)
- [ ] Terminal command implementations (all World 1 commands)
- [ ] Visualization engine + FilesystemMap
- [ ] Dashboard page
- [ ] World map page

### Content
- [ ] World 1: Survival (all lessons, quests, quizzes)

## Phase 3: RPG Systems (Weeks 7-8)
**Goal**: Gamification fully functional.

### Backend
- [ ] XP and leveling system
- [ ] Achievement engine + seed achievements
- [ ] Skill tree data model + endpoints
- [ ] Review engine (SM-2) + endpoints

### Frontend
- [ ] XP bar, level-up animation
- [ ] Achievement toasts + gallery
- [ ] Skill tree canvas (pan, zoom, unlocks)
- [ ] Daily review session UI
- [ ] Player badge + rank display

## Phase 4: Worlds 2-5 (Weeks 9-14)
**Goal**: Content expansion to Administrator level.

### Backend
- [ ] Quest engine + validation
- [ ] Lab system + scenario presets
- [ ] Project system + step validation

### Frontend
- [ ] Quest runner UI
- [ ] Lab environment UI
- [ ] Project workspace UI
- [ ] ProcessWorld, PermissionGates, NetworkRoads visualizations
- [ ] Terminal commands for worlds 2-5

### Content
- [ ] World 2: Apprentice
- [ ] World 3: Operator
- [ ] World 4: Builder
- [ ] World 5: Administrator

## Phase 5: Advanced Systems (Weeks 15-18)
**Goal**: Deep Linux concepts and advanced visualizations.

### Backend
- [ ] Advanced mastery evaluation (transfer, retention)
- [ ] Weak area identification + remediation
- [ ] Analytics dashboard computation
- [ ] Simulator state sync + persistence

### Frontend
- [ ] MemoryCity, KernelThrone, ContainerShips visualizations
- [ ] Analytics dashboard (Recharts)
- [ ] Sandbox mode with save/load
- [ ] Terminal commands for worlds 6-7

### Content
- [ ] World 6: Engineer
- [ ] World 7: Infrastructure

## Phase 6: Security & Mastery (Weeks 19-22)
**Goal**: Security-focused content and mastery polish.

### Content
- [ ] World 8: Security
- [ ] World 9: Expert
- [ ] World 10: Master

### Frontend
- [ ] SystemCallFlow visualization
- [ ] Advanced terminal (pipes, redirections, job control)

### Backend
- [ ] Parametric quest generation
- [ ] Enterprise scenario pack
- [ ] Final achievement set

## Phase 7: Polish & Release (Weeks 23-24)
**Goal**: Production-ready artifact.

- [ ] Performance optimization (bundle size, animation budget)
- [ ] Accessibility audit (keyboard nav, screen reader, contrast)
- [ ] Cross-browser testing
- [ ] Offline support (PWA service worker)
- [ ] Installer scripts (macOS, Linux, Windows via WSL)
- [ ] Documentation and onboarding
- [ ] Final bug fix pass

## Milestone Checkpoints
| Phase | Deliverable | Success Criteria |
|-------|-------------|------------------|
| 1 | `docker-compose up` shows login + terminal | Terminal accepts `ls`, `cd`, `pwd` |
| 2 | First lesson completion | Lesson flow works, mastery score computed |
| 3 | Level-up + achievement unlock | XP system functional, skill tree renders |
| 4 | World 5 complete | 50+ lessons, 20+ quests, 10+ labs playable |
| 5 | Advanced visualizations | 8 visualization types, analytics dashboard |
| 6 | All worlds complete | 100+ lessons, 50+ quests, 20+ labs |
| 7 | Release candidate | No P0 bugs, <3s TTI, 60fps animations |

## Risk Mitigation
- **Content scope**: Use parametric generation and templating to scale content without linear effort.
- **Performance**: Terminal simulator must stay under 50ms per command. Use Web Workers for heavy visualizations.
- **Complexity**: Keep backend stateless. All game logic that can run client-side, does.
