# Linux Odyssey — API Design (FastAPI)

## Base URL
- Development: `http://localhost:8000/api/v1`
- All endpoints return JSON and use standard HTTP status codes.

## Authentication
- Local-only: `POST /auth/token` returns a JWT signed with a local secret.
- Token is passed via `Authorization: Bearer <token>` header.
- No OAuth, no external identity providers.

## Common Response Wrapper
All successful responses wrap data in a consistent envelope:
```json
{ "success": true, "data": { ... }, "meta": { "timestamp": "..." } }
```
Errors:
```json
{ "success": false, "error": { "code": "ERR_CODE", "message": "Human readable", "details": {} } }
```

## Endpoints by Domain

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Create local user |
| POST | `/auth/token` | Login, receive JWT |
| GET | `/auth/me` | Current user profile |

### Users & Profiles
| Method | Path | Description |
|--------|------|-------------|
| GET | `/users/me` | Full user + profile |
| PATCH | `/users/me` | Update profile/settings |
| DELETE | `/users/me` | Delete all local data |

### Worlds
| Method | Path | Description |
|--------|------|-------------|
| GET | `/worlds` | List all worlds with lock status |
| GET | `/worlds/{slug}` | World detail + lessons + quests |

### Lessons
| Method | Path | Description |
|--------|------|-------------|
| GET | `/lessons` | List lessons (filter by world) |
| GET | `/lessons/{slug}` | Full lesson payload |
| POST | `/lessons/{slug}/start` | Mark as started, return simulator state |
| POST | `/lessons/{slug}/event` | Stream terminal events |
| POST | `/lessons/{slug}/complete` | Submit completion evidence |
| POST | `/lessons/{slug}/mastery` | Evaluate mastery, return result |

### Quests
| Method | Path | Description |
|--------|------|-------------|
| GET | `/quests` | List quests |
| GET | `/quests/{slug}` | Quest detail + scenario |
| POST | `/quests/{slug}/start` | Initialize quest state |
| POST | `/quests/{slug}/validate` | Submit current state for validation |
| POST | `/quests/{slug}/hint` | Request hint (applies XP penalty) |
| POST | `/quests/{slug}/complete` | Finish quest, award rewards |

### Labs
| Method | Path | Description |
|--------|------|-------------|
| GET | `/labs` | List labs |
| GET | `/labs/{slug}` | Lab scenario config |
| POST | `/labs/{slug}/start` | Load lab simulator preset |
| POST | `/labs/{slug}/validate` | Validate fix |

### Projects
| Method | Path | Description |
|--------|------|-------------|
| GET | `/projects` | List projects |
| GET | `/projects/{slug}` | Project steps |
| POST | `/projects/{slug}/step/{stepId}` | Validate step completion |
| POST | `/projects/{slug}/complete` | Final validation |

### Skills & Skill Tree
| Method | Path | Description |
|--------|------|-------------|
| GET | `/skills` | Full skill tree with dependencies |
| GET | `/skills/me` | User's skill levels |

### Achievements
| Method | Path | Description |
|--------|------|-------------|
| GET | `/achievements` | All achievements |
| GET | `/achievements/me` | Unlocked achievements |
| POST | `/achievements/check` | Trigger achievement evaluation |

### Progress
| Method | Path | Description |
|--------|------|-------------|
| GET | `/progress` | Aggregate progress summary |
| GET | `/progress/{contentType}/{contentId}` | Specific content progress |

### Mastery
| Method | Path | Description |
|--------|------|-------------|
| GET | `/mastery` | Overall mastery dashboard |
| GET | `/mastery/weak-areas` | Identified weak topics |
| POST | `/mastery/evaluate` | Run mastery evaluation engine |

### Reviews (SRS)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/reviews/due` | Due review items for today |
| GET | `/reviews/next` | Single next review |
| POST | `/reviews/{id}/result` | Submit review result (0-5) |
| GET | `/reviews/stats` | SRS statistics |

### Analytics
| Method | Path | Description |
|--------|------|-------------|
| POST | `/analytics/event` | Fire-and-forget event |
| GET | `/analytics/dashboard` | Computed stats |
| GET | `/analytics/learning-velocity` | Commands/hour, XP/day |

### Terminal
| Method | Path | Description |
|--------|------|-------------|
| POST | `/terminal/command` | Server-side command validation for complex labs |
| POST | `/terminal/sync` | Sync simulator state to server |
| GET | `/terminal/history` | Paginated command history |

## Detailed Schema Samples

### POST /auth/register
Request:
```json
{ "username": "novice_01", "passphrase": "optional-secret" }
```
Response:
```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "username": "novice_01", "created_at": "..." },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### GET /lessons/{slug}
Response:
```json
{
  "success": true,
  "data": {
    "slug": "navigation-basics",
    "name": "Navigation Basics",
    "world_slug": "survival",
    "story": { "title": "The Lost Traveler", "panels": [...] },
    "visual_explanation": { "type": "filesystem-map", "config": {} },
    "simulator_config": { "cwd": "/home/novice", "filesystem": {} },
    "objectives": [],
    "mastery_threshold": 0.85,
    "estimated_minutes": 12,
    "is_locked": false,
    "user_progress": { "status": "started", "mastery_score": null }
  }
}
```

### POST /lessons/{slug}/mastery
Request:
```json
{
  "objective_results": [
    { "objective_id": "navigate-to-etc", "passed": true, "evidence": { "command": "cd /etc" } },
    { "objective_id": "list-contents", "passed": true, "evidence": { "command": "ls -la" } }
  ],
  "quiz_score": 1.0,
  "time_seconds": 340
}
```
Response:
```json
{
  "success": true,
  "data": {
    "mastery_score": 0.95,
    "passed": true,
    "unlocks": ["lesson:file-creation", "quest:recover-map"],
    "xp_awarded": 150,
    "achievement_unlocks": ["first_command", "explorer"]
  }
}
```

### POST /reviews/{id}/result
Request:
```json
{ "quality": 4 }
```
Response:
```json
{
  "success": true,
  "data": {
    "next_review_at": "2026-06-03T10:00:00Z",
    "interval": 3,
    "repetitions": 2,
    "ef": 2.36
  }
}
```

### POST /analytics/event
Request:
```json
{
  "event_type": "command",
  "event_data": { "command": "rm -rf /", "context": "lesson:file-deletion", "mistake": true },
  "duration_ms": 1200
}
```
