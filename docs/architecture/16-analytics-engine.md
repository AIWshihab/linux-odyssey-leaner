# Linux Odyssey — Analytics Engine Architecture

## Purpose
Analytics track learning behavior, identify patterns, and surface insights to the learner. All data is local-only and privacy-preserving.

## Event Schema
```python
class AnalyticsEvent(Base):
    user_id = Column(Integer, ForeignKey("users.id"))
    event_type = Column(String, nullable=False)
    event_data = Column(JSON, nullable=False)
    duration_ms = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
```

## Event Types
| Type | Data | Purpose |
|------|------|---------|
| `session_start` | `session_id`, `context` | Track learning sessions |
| `command_executed` | `command`, `exit_code`, `context`, `mistake` | Command frequency and errors |
| `lesson_started` | `lesson_slug` | Engagement tracking |
| `lesson_completed` | `lesson_slug`, `time_seconds`, `mastery_score` | Completion rates |
| `quest_completed` | `quest_slug`, `hints_used`, `time_seconds` | Quest performance |
| `review_answered` | `item_id`, `quality`, `time_seconds` | SRS accuracy |
| `flow_exit` | `context`, `time_in_session` | Detect drop-off points |
| `mistake_made` | `command`, `error_type`, `concept` | Weak area identification |
| `hint_requested` | `context`, `hint_level` | Scaffold dependency |
| `achievement_unlocked` | `achievement_slug` | Milestone tracking |

## Aggregated Metrics
Computed on-demand or cached in `profiles`:
- **Total hours learned**: Sum of session durations.
- **Commands executed**: Count of `command_executed` events.
- **Mastery velocity**: Mastery scores over time.
- **Learning streak**: Consecutive days with events.
- **Retention score**: Percentage of review items answered correctly on first try.
- **Weak topics**: Concepts with highest mistake rates.
- **Flow state index**: Ratio of session length to interruption count.

## Dashboard Data
```typescript
interface AnalyticsDashboard {
  totalHours: number;
  commandsExecuted: number;
  lessonsCompleted: number;
  questsCompleted: number;
  averageMastery: number;
  currentStreak: number;
  longestStreak: number;
  retentionScore: number;
  weeklyActivity: DayActivity[];
  skillProgress: SkillProgressData[];
  weakAreas: WeakArea[];
  learningVelocity: VelocityData[];
}
```

## Backend Computation
```python
def get_dashboard(db: Session, user_id: int) -> AnalyticsDashboard:
    # Aggregate events into metrics
    # Return pre-computed values where possible
```

All analytics writes are fire-and-forget via `BackgroundTasks` to avoid blocking API responses.
