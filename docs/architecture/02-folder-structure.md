# Linux Odyssey — Complete Folder Structure

```
linux-odyssey/
├── docs/
│   ├── architecture/                 # All architecture documents
│   │   ├── 01-system-overview.md
│   │   ├── 02-folder-structure.md
│   │   ├── 03-database-schema.md
│   │   ├── 04-api-design.md
│   │   ├── 05-frontend-architecture.md
│   │   ├── 06-backend-architecture.md
│   │   ├── 07-learning-engine.md
│   │   ├── 08-quest-engine.md
│   │   ├── 09-terminal-simulator.md
│   │   ├── 10-skill-tree.md
│   │   ├── 11-lab-system.md
│   │   ├── 12-project-system.md
│   │   ├── 13-achievement-system.md
│   │   ├── 14-mastery-engine.md
│   │   ├── 15-review-engine.md
│   │   ├── 16-analytics-engine.md
│   │   ├── 17-deployment.md
│   │   └── 18-roadmap.md
│   └── learning-design/              # Pedagogy docs, content specs
│       ├── world-01-survival.md
│       ├── world-02-apprentice.md
│       ├── world-03-operator.md
│       ├── world-04-builder.md
│       ├── world-05-administrator.md
│       ├── world-06-engineer.md
│       ├── world-07-infrastructure.md
│       ├── world-08-security.md
│       ├── world-09-expert.md
│       └── world-10-master.md
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                   # FastAPI application entrypoint
│   │   ├── config.py                 # Pydantic Settings
│   │   ├── dependencies.py           # FastAPI dependencies (DB session, auth)
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── constants.py          # App-wide constants
│   │   │   ├── exceptions.py         # Custom exceptions
│   │   │   └── security.py           # Local auth, hashing
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   ├── base.py               # SQLAlchemy Base, engine, session
│   │   │   ├── init_db.py            # Create tables, seed data
│   │   │   └── migrations/           # Alembic migrations (optional)
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── profile.py
│   │   │   ├── world.py
│   │   │   ├── lesson.py
│   │   │   ├── quest.py
│   │   │   ├── project.py
│   │   │   ├── lab.py
│   │   │   ├── skill.py
│   │   │   ├── achievement.py
│   │   │   ├── progress.py
│   │   │   ├── mastery.py
│   │   │   ├── review_item.py
│   │   │   ├── analytics_event.py
│   │   │   ├── command_history.py
│   │   │   ├── filesystem_state.py
│   │   │   └── simulator_state.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── profile.py
│   │   │   ├── world.py
│   │   │   ├── lesson.py
│   │   │   ├── quest.py
│   │   │   ├── project.py
│   │   │   ├── lab.py
│   │   │   ├── skill.py
│   │   │   ├── achievement.py
│   │   │   ├── progress.py
│   │   │   ├── mastery.py
│   │   │   ├── review.py
│   │   │   ├── analytics.py
│   │   │   ├── terminal.py
│   │   │   └── common.py
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── deps.py               # Router-level deps
│   │   │   └── v1/
│   │   │       ├── __init__.py
│   │   │       ├── router.py         # Aggregates all v1 routers
│   │   │       ├── auth.py
│   │   │       ├── users.py
│   │   │       ├── worlds.py
│   │   │       ├── lessons.py
│   │   │       ├── quests.py
│   │   │       ├── projects.py
│   │   │       ├── labs.py
│   │   │       ├── skills.py
│   │   │       ├── achievements.py
│   │   │       ├── progress.py
│   │   │       ├── mastery.py
│   │   │       ├── reviews.py
│   │   │       ├── analytics.py
│   │   │       └── terminal.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── user_service.py
│   │   │   ├── lesson_service.py
│   │   │   ├── quest_service.py
│   │   │   ├── lab_service.py
│   │   │   ├── project_service.py
│   │   │   ├── skill_service.py
│   │   │   ├── achievement_service.py
│   │   │   ├── mastery_service.py
│   │   │   ├── review_service.py
│   │   │   ├── analytics_service.py
│   │   │   └── terminal_service.py
│   │   ├── engines/
│   │   │   ├── __init__.py
│   │   │   ├── mastery_engine.py     # Mastery evaluation logic
│   │   │   ├── review_engine.py      # SRS algorithm (SM-2 variant)
│   │   │   ├── quest_engine.py       # Quest state machine
│   │   │   ├── lab_engine.py         # Lab scenario loader & validator
│   │   │   └── analytics_engine.py   # Aggregation & insights
│   │   └── utils/
│   │       ├── __init__.py
│   │       ├── seed_data.py          # Static content seeding
│   │       └── validators.py
│   ├── tests/
│   │   ├── __init__.py
│   │   ├── conftest.py
│   │   ├── test_api/
│   │   │   ├── test_auth.py
│   │   │   ├── test_lessons.py
│   │   │   ├── test_quests.py
│   │   │   └── test_mastery.py
│   │   ├── test_engines/
│   │   │   ├── test_mastery_engine.py
│   │   │   ├── test_review_engine.py
│   │   │   └── test_quest_engine.py
│   │   └── test_services/
│   │       └── test_user_service.py
│   ├── alembic/
│   │   ├── env.py
│   │   ├── script.py.mako
│   │   └── versions/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── .env.example
│
├── frontend/
│   ├── app/                          # Next.js 14 App Router
│   │   ├── layout.tsx                # Root layout (dark theme, fonts)
│   │   ├── page.tsx                  # Landing / Dashboard
│   │   ├── globals.css
│   │   ├── (game)/
│   │   │   ├── layout.tsx            # Game shell (sidebar, top bar)
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx          # Player dashboard
│   │   │   ├── worlds/
│   │   │   │   └── page.tsx          # World selection map
│   │   │   ├── world/
│   │   │   │   └── [worldId]/
│   │   │   │       └── page.tsx      # World hub / lessons
│   │   │   ├── lesson/
│   │   │   │   └── [lessonId]/
│   │   │   │       └── page.tsx      # Lesson player
│   │   │   ├── quest/
│   │   │   │   └── [questId]/
│   │   │   │       └── page.tsx      # Quest runner
│   │   │   ├── lab/
│   │   │   │   └── [labId]/
│   │   │   │       └── page.tsx      # Lab environment
│   │   │   ├── project/
│   │   │   │   └── [projectId]/
│   │   │   │       └── page.tsx      # Project workspace
│   │   │   ├── skill-tree/
│   │   │   │   └── page.tsx          # Interactive skill tree
│   │   │   ├── sandbox/
│   │   │   │   └── page.tsx          # Free-play terminal
│   │   │   ├── review/
│   │   │   │   └── page.tsx          # SRS review session
│   │   │   └── analytics/
│   │   │       └── page.tsx          # Player stats
│   │   └── api/                      # Next.js route handlers (if needed)
│   ├── components/
│   │   ├── ui/                       # shadcn/ui primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── tooltip.tsx
│   │   │   └── ...
│   │   ├── terminal/
│   │   │   ├── Terminal.tsx          # Main terminal wrapper
│   │   │   ├── TerminalInput.tsx
│   │   │   ├── TerminalOutput.tsx
│   │   │   ├── CommandParser.ts
│   │   │   ├── Simulator.ts          # Core simulation engine
│   │   │   ├── commands/             # Per-command implementations
│   │   │   │   ├── index.ts
│   │   │   │   ├── pwd.ts
│   │   │   │   ├── ls.ts
│   │   │   │   ├── cd.ts
│   │   │   │   ├── mkdir.ts
│   │   │   │   ├── rm.ts
│   │   │   │   ├── cat.ts
│   │   │   │   ├── chmod.ts
│   │   │   │   ├── ps.ts
│   │   │   │   ├── ssh.ts
│   │   │   │   ├── systemctl.ts
│   │   │   │   └── ...
│   │   │   └── visualizers/
│   │   │       ├── FileDeletionViz.tsx
│   │   │       ├── PermissionViz.tsx
│   │   │       └── ProcessViz.tsx
│   │   ├── visualizations/
│   │   │   ├── VisualizationEngine.tsx
│   │   │   ├── FilesystemMap.tsx
│   │   │   ├── ProcessWorld.tsx
│   │   │   ├── MemoryCity.tsx
│   │   │   ├── NetworkRoads.tsx
│   │   │   ├── KernelThrone.tsx
│   │   │   ├── PermissionGates.tsx
│   │   │   ├── ContainerShips.tsx
│   │   │   └── SystemCallFlow.tsx
│   │   ├── game/
│   │   │   ├── XPDisplay.tsx
│   │   │   ├── SkillTreeCanvas.tsx
│   │   │   ├── AchievementToast.tsx
│   │   │   ├── QuestLog.tsx
│   │   │   ├── PlayerBadge.tsx
│   │   │   └── RankDisplay.tsx
│   │   ├── lesson/
│   │   │   ├── LessonPlayer.tsx
│   │   │   ├── StoryPanel.tsx
│   │   │   ├── GuidedPractice.tsx
│   │   │   ├── ChallengePanel.tsx
│   │   │   ├── QuizPanel.tsx
│   │   │   └── MasteryGate.tsx
│   │   ├── layout/
│   │   │   ├── GameShell.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── TopBar.tsx
│   │   │   └── WorldMap.tsx
│   │   └── analytics/
│   │       ├── StatsChart.tsx
│   │       ├── Heatmap.tsx
│   │       └── SkillRadar.tsx
│   ├── lib/
│   │   ├── api.ts                    # Typed API client (axios/fetch)
│   │   ├── constants.ts              # Frontend constants
│   │   ├── utils.ts                  # cn(), helpers
│   │   └── theme.ts                  # Dark mode config
│   ├── types/
│   │   ├── index.ts                  # Global types
│   │   ├── terminal.ts               # Simulator types
│   │   ├── game.ts                   # RPG types
│   │   ├── lesson.ts                 # Lesson types
│   │   └── api.ts                    # API DTO types
│   ├── hooks/
│   │   ├── useTerminal.ts
│   │   ├── useLesson.ts
│   │   ├── useQuest.ts
│   │   ├── useMastery.ts
│   │   ├── useReview.ts
│   │   └── useSimulatorState.ts
│   ├── stores/
│   │   ├── gameStore.ts              # Zustand: XP, level, currency
│   │   ├── terminalStore.ts          # Zustand: terminal state
│   │   ├── lessonStore.ts            # Zustand: active lesson
│   │   └── userStore.ts              # Zustand: profile, settings
│   ├── public/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── sprites/
│   │   │   └── animations/
│   │   └── manifest.json
│   ├── styles/
│   │   └── cyber-theme.css           # Custom cyberpunk vars
│   ├── next.config.js
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── Dockerfile
│
├── docker/
│   ├── docker-compose.yml
│   ├── docker-compose.prod.yml
│   └── nginx/
│       └── nginx.conf
│
├── scripts/
│   ├── seed.py                       # One-shot content seed
│   ├── build.sh                      # Build both services
│   └── dev.sh                        # Start local dev stack
│
├── infra/
│   └── kubernetes/                   # Future k8s manifests (optional)
│
├── Makefile
├── README.md
└── AGENTS.md
```
