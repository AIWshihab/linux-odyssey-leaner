# Linux Odyssey — Database Schema Design

## Overview
SQLite is used as the sole database. All tables use integer primary keys. Foreign keys are enforced. JSON columns (stored as TEXT with JSON1 extension) are used for flexible structured data like simulator states, lesson content blocks, and skill tree positions.

## Entity Relationship Summary

```
User 1──1 Profile
User 1──* Progress
User 1──* AchievementUnlock
User 1──* CommandHistory
User 1──* AnalyticsEvent
User 1──* ReviewItem
User 1──* SimulatorState
User 1──* MasteryRecord

World 1──* Lesson
World 1──* Quest
World 1──* Lab
World 1──* Project

Lesson 1──* Progress
Lesson 1──* MasteryRecord
Lesson 1──* ReviewItem

Quest 1──* Progress
Quest 1──* MasteryRecord

Skill 1──* SkillDependency (self-referencing)
Skill 1──* UserSkill

Achievement 1──* AchievementUnlock
```

## Detailed Table Specifications

### Table: `users`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| username | TEXT | UNIQUE, NOT NULL | Local display name |
| passphrase_hash | TEXT | NULL | Optional local lock |
| created_at | DATETIME | DEFAULT now | |
| updated_at | DATETIME | DEFAULT now | |

### Table: `profiles`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id, UNIQUE | |
| current_world_id | INTEGER | FK → worlds.id | |
| current_level | INTEGER | DEFAULT 1 | Player level |
| total_xp | INTEGER | DEFAULT 0 | |
| title | TEXT | DEFAULT "Terminal Novice" | Current rank title |
| avatar_config | TEXT | JSON | Colors, sprites |
| settings | TEXT | JSON | Theme, notifications, difficulty |
| streak_days | INTEGER | DEFAULT 0 | |
| last_activity_at | DATETIME | NULL | |

### Table: `worlds`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| slug | TEXT | UNIQUE, NOT NULL | e.g., "survival" |
| name | TEXT | NOT NULL | e.g., "World 1: Survival" |
| description | TEXT | NOT NULL | |
| theme | TEXT | NOT NULL | JSON: colors, bg image, music |
| order_index | INTEGER | NOT NULL | Display order |
| unlock_requirements | TEXT | JSON | Mastery conditions to unlock |

### Table: `lessons`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| world_id | INTEGER | FK → worlds.id | |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| order_index | INTEGER | NOT NULL | |
| content_blocks | TEXT | NOT NULL, JSON | Story, visual, animation configs |
| simulator_config | TEXT | NOT NULL, JSON | Initial filesystem, env vars |
| objectives | TEXT | NOT NULL, JSON | List of mastery objectives |
| mastery_threshold | REAL | DEFAULT 0.85 | Required score to pass (0-1) |
| estimated_minutes | INTEGER | DEFAULT 15 | |
| unlock_requirements | TEXT | JSON | Prerequisite lesson slugs |

### Table: `quests`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| world_id | INTEGER | FK → worlds.id | |
| lesson_id | INTEGER | FK → lessons.id, NULL | Optional tie |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| quest_type | TEXT | NOT NULL | "diagnostic", "repair", "investigate", "deploy" |
| scenario_config | TEXT | NOT NULL, JSON | Initial broken state, hints, solution tree |
| objectives | TEXT | NOT NULL, JSON | Checklist of completion criteria |
| rewards | TEXT | NOT NULL, JSON | XP, skill points, unlocks |
| difficulty | INTEGER | DEFAULT 1 | 1-5 |

### Table: `labs`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| world_id | INTEGER | FK → worlds.id | |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| lab_type | TEXT | NOT NULL | "broken-server", "compromised", "performance", "security" |
| scenario_config | TEXT | NOT NULL, JSON | Full simulator preset |
| validation_rules | TEXT | NOT NULL, JSON | Assertions to verify fix |
| hints | TEXT | JSON | Tiered hints with penalties |
| time_limit_seconds | INTEGER | NULL | Optional timer |

### Table: `projects`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| world_id | INTEGER | FK → worlds.id | |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| steps | TEXT | NOT NULL, JSON | Ordered steps with instructions |
| deliverables | TEXT | NOT NULL, JSON | What the simulator must validate |
| rewards | TEXT | NOT NULL, JSON | |

### Table: `skills`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| category | TEXT | NOT NULL | "fundamentals", "networking", "security", etc. |
| tree_position | TEXT | NOT NULL, JSON | {x, y} for visualization |
| max_level | INTEGER | DEFAULT 5 | |

### Table: `skill_dependencies`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| skill_id | INTEGER | FK → skills.id | |
| prerequisite_skill_id | INTEGER | FK → skills.id | |

### Table: `user_skills`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| skill_id | INTEGER | FK → skills.id | |
| level | INTEGER | DEFAULT 0 | Current level |
| xp | INTEGER | DEFAULT 0 | XP within this skill |

### Table: `achievements`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| slug | TEXT | UNIQUE, NOT NULL | |
| name | TEXT | NOT NULL | |
| description | TEXT | NOT NULL | |
| icon | TEXT | NOT NULL | Sprite/asset name |
| unlock_condition | TEXT | NOT NULL, JSON | Trigger definition |
| secret | BOOLEAN | DEFAULT FALSE | Hidden until unlocked |

### Table: `achievement_unlocks`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| achievement_id | INTEGER | FK → achievements.id | |
| unlocked_at | DATETIME | DEFAULT now | |

### Table: `progress`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| content_type | TEXT | NOT NULL | "lesson", "quest", "lab", "project" |
| content_id | INTEGER | NOT NULL | Polymorphic FK |
| status | TEXT | NOT NULL | "locked", "available", "started", "completed", "mastered" |
| started_at | DATETIME | NULL | |
| completed_at | DATETIME | NULL | |
| mastery_score | REAL | NULL | 0-1 |
| attempts | INTEGER | DEFAULT 0 | |
| best_time_seconds | INTEGER | NULL | |

### Table: `mastery_records`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| lesson_id | INTEGER | FK → lessons.id | |
| objective_id | TEXT | NOT NULL | From lesson.objectives |
| passed | BOOLEAN | DEFAULT FALSE | |
| evidence | TEXT | JSON | Snapshot of proof |
| evaluated_at | DATETIME | DEFAULT now | |

### Table: `review_items`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| content_type | TEXT | NOT NULL | "command", "concept", "mistake" |
| content_key | TEXT | NOT NULL | e.g., "ls -la" or "chmod-octal" |
| question_data | TEXT | NOT NULL, JSON | Prompt, answers, type |
| ef | REAL | DEFAULT 2.5 | SM-2 easiness factor |
| interval | INTEGER | DEFAULT 0 | Days |
| repetitions | INTEGER | DEFAULT 0 | |
| next_review_at | DATETIME | NOT NULL | |
| last_review_at | DATETIME | NULL | |

### Table: `command_history`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| session_id | TEXT | NOT NULL | Group commands by session |
| command | TEXT | NOT NULL | Raw input |
| parsed_command | TEXT | NOT NULL, JSON | Structured |
| cwd | TEXT | NOT NULL | Working directory at time |
| exit_code | INTEGER | DEFAULT 0 | |
| timestamp | DATETIME | DEFAULT now | |
| context | TEXT | NULL, JSON | Lesson/quest/lab ID if applicable |

### Table: `simulator_states`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| state_type | TEXT | NOT NULL | "sandbox", "lesson", "quest", "lab" |
| context_id | TEXT | NULL | lesson/quest/lab slug |
| filesystem | TEXT | NOT NULL, JSON | Full simulated filesystem |
| env | TEXT | NOT NULL, JSON | Environment variables |
| processes | TEXT | NOT NULL, JSON | Simulated process table |
| network | TEXT | NULL, JSON | Simulated network config |
| updated_at | DATETIME | DEFAULT now | |

### Table: `analytics_events`
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PK, auto | |
| user_id | INTEGER | FK → users.id | |
| event_type | TEXT | NOT NULL | "command", "mistake", "completion", "review", "flow_exit" |
| event_data | TEXT | NOT NULL, JSON | Arbitrary payload |
| duration_ms | INTEGER | NULL | Event duration |
| created_at | DATETIME | DEFAULT now | |

## Indexes

```sql
CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_progress_status ON progress(status);
CREATE INDEX idx_review_next ON review_items(user_id, next_review_at);
CREATE INDEX idx_command_history_user_ts ON command_history(user_id, timestamp);
CREATE INDEX idx_analytics_user_type ON analytics_events(user_id, event_type);
CREATE INDEX idx_simulator_user_type ON simulator_states(user_id, state_type);
```

## JSON Schema Examples

### `lessons.simulator_config`
```json
{
  "cwd": "/home/novice",
  "env": { "USER": "novice", "HOME": "/home/novice", "PATH": "/usr/bin" },
  "filesystem": {
    "type": "directory",
    "children": {
      "home": { "type": "directory", "children": { ... } },
      "var": { "type": "directory", "children": { "log": { ... } } }
    }
  }
}
```

### `lessons.objectives`
```json
[
  {
    "id": "navigate-to-etc",
    "description": "Navigate to /etc directory",
    "validation_type": "command_pattern",
    "validation_config": { "pattern": "cd /etc" }
  },
  {
    "id": "list-contents",
    "description": "List contents with details",
    "validation_type": "command_pattern",
    "validation_config": { "pattern": "ls -l", "cwd": "/etc" }
  }
]
```

### `quests.scenario_config`
```json
{
  "narrative_setup": "The web server is down. Users report 502 errors.",
  "initial_state": { "filesystem": { ... }, "processes": [ ... ], "services": { ... } },
  "hints": [
    { "text": "Check if nginx is running", "penalty_xp": 5 },
    { "text": "Look at the error logs", "penalty_xp": 10 }
  ],
  "solution_tree": {
    "root": "diagnose",
    "steps": ["check_service", "check_logs", "fix_config", "restart"]
  }
}
```
