# Linux Odyssey — Backend Architecture

## Overview
FastAPI serves a JSON REST API over HTTP. The backend is stateless; all state lives in SQLite. It handles content delivery, progression logic, spaced repetition scheduling, analytics persistence, and mastery evaluation.

## Entry Point
`backend/app/main.py` creates the FastAPI app, registers routers, configures CORS (localhost-only), and mounts static files if needed.

## Layered Architecture

```
API Layer (FastAPI Routers)
    │ Validates input (Pydantic schemas)
    │ Enforces auth (JWT dependency)
    ▼
Service Layer (Business Logic)
    │ Orchestrates multiple models/engines
    │ Handles transactions
    ▼
Engine Layer (Core Algorithms)
    │ Mastery evaluation, SRS, quest state machines
    │ Pure functions + DB reads
    ▼
Data Layer (SQLAlchemy + SQLite)
    │ Models, queries, migrations
    ▼
SQLite File (local filesystem)
```

## Key Modules

### `app/core/config.py`
Pydantic Settings loads from `.env`:
```python
class Settings(BaseSettings):
    app_name: str = "Linux Odyssey"
    database_url: str = "sqlite:///./linux_odyssey.db"
    secret_key: str  # JWT signing
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24 * 7  # 7 days
```

### `app/core/security.py`
- `create_access_token(data: dict)` → JWT string
- `verify_password(plain, hashed)` → bool
- `get_password_hash(plain)` → hash string
- `get_current_user(token)` → User model (FastAPI dependency)

### `app/db/base.py`
- SQLAlchemy 2.0 `create_async_engine` (or sync engine for SQLite simplicity)
- `SessionLocal` context manager
- `Base = declarative_base()`

### `app/dependencies.py`
- `get_db()` → yields DB session
- `get_current_user()` → extracts user from JWT, validates existence

## Router Registration
```python
app = FastAPI(title="Linux Odyssey API", version="1.0.0")
app.include_router(v1_router, prefix="/api/v1")
```

## Service Layer Design

Each service module (`*_service.py`) contains pure functions that accept a `Session` and parameters:

```python
def start_lesson(db: Session, user_id: int, lesson_slug: str) -> Progress:
    lesson = lesson_service.get_lesson_by_slug(db, lesson_slug)
    progress = progress_service.get_or_create(db, user_id, "lesson", lesson.id)
    if progress.status == "locked":
        raise ForbiddenException("Lesson is locked")
    progress.status = "started"
    progress.started_at = datetime.utcnow()
    db.commit()
    return progress
```

Services are NOT classes. They are modules of functions. This avoids hidden state and makes testing trivial.

## Engine Layer Design

Engines contain the algorithmic core. They are stateless and deterministic.

### `mastery_engine.py`
```python
def evaluate_mastery(
    objectives: list[Objective],
    objective_results: list[ObjectiveResult],
    quiz_score: float,
    time_seconds: int,
    estimated_minutes: int,
) -> MasteryResult:
    ...
```

### `review_engine.py`
```python
def schedule_review(
    quality: int,  # 0-5
    repetitions: int,
    ef: float,
    interval: int,
) -> ReviewSchedule:
    # SM-2 algorithm
    ...
```

### `quest_engine.py`
```python
def validate_quest_state(
    scenario_config: QuestScenario,
    simulator_state: SimulatorState,
    objectives: list[QuestObjective],
) -> ValidationResult:
    ...
```

## Error Handling
All routers use a global exception handler. Custom exceptions:
- `NotFoundException` → 404
- `ForbiddenException` → 403
- `ValidationError` → 422
- `ConflictException` → 409

Response format is standardized via a middleware.

## Async Strategy
FastAPI supports async, but SQLite benefits from sync access in a single thread. We use:
- Sync SQLAlchemy sessions
- `def` endpoints (not `async def`) for DB-bound routes
- Background tasks (`BackgroundTasks`) for analytics writes to prevent blocking

## Testing
- `pytest` with `TestClient`
- In-memory SQLite for test isolation
- Factory Boy or custom fixtures for model generation
- 80% minimum coverage target for engine layer
