# Linux Odyssey — Achievement System Architecture

## Purpose
Achievements provide extrinsic motivation, surprise, and social proof (even in single-player). They mark milestones, encourage exploration, and reward persistence.

## Achievement Categories
1. **Progression**: Level-based, world completion.
2. **Skill**: Mastery of specific skill tree nodes.
3. **Exploration**: Discovering hidden features, easter eggs.
4. **Streak**: Consecutive days of activity.
5. **Perfection**: Perfect scores, no-hint completions.
6. **Community**: (Future) Sharing, contributing.

## Achievement Schema
```python
class Achievement(Base):
    id = Column(Integer, primary_key=True)
    slug = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    icon = Column(String, nullable=False)
    category = Column(String, nullable=False)
    secret = Column(Boolean, default=False)
    unlock_condition = Column(JSON, nullable=False)
```

## Unlock Conditions (JSON DSL)
```json
{ "type": "command_count", "command": "ls", "count": 100 }
{ "type": "lesson_completed", "slug": "navigation-basics" }
{ "type": "mastery_score", "score": 1.0, "count": 5 }
{ "type": "quest_completed", "quest_type": "investigate", "count": 3 }
{ "type": "streak", "days": 7 }
{ "type": "lab_no_hints", "difficulty": 3 }
{ "type": "compound", "operator": "AND", "conditions": [...] }
```

## Evaluation Triggers
- On lesson completion
- On quest completion
- On command execution (batched every 10 commands)
- On daily login (streak check)
- On mastery evaluation

## UI Behavior
- When unlocked: toast notification with icon and fanfare animation.
- Secret achievements show "???" until unlocked.
- Achievement gallery page shows all achievements with progress bars for in-progress ones.
