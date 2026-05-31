# Linux Odyssey — Mastery Engine Architecture

## Purpose
The Mastery Engine determines whether a learner has truly learned a concept. It prevents progression-by-guessing and enforces durable skill acquisition. Mastery is binary per objective and scalar per lesson.

## Mastery Dimensions
1. **Accuracy**: Correct command usage and quiz answers.
2. **Speed**: Completion within reasonable time (not rushed, not stalled).
3. **Retention**: Performance on review items over time.
4. **Transfer**: Success on quests/labs requiring the skill in new contexts.

## Objective-Level Evaluation
Each lesson objective is evaluated against evidence submitted from the client:

```python
class ObjectiveResult(BaseModel):
    objective_id: str
    passed: bool
    evidence: dict  # Command used, state snapshot, timestamp
```

Validation types (same as Learning Engine):
- `command_pattern`: Regex match on executed command
- `command_output`: Substring match in output
- `state_assertion`: Filesystem/process state check
- `sequence`: Ordered command execution
- `no_mistake`: Zero specific error occurrences

## Lesson-Level Mastery Score
```python
def compute_mastery_score(
    objective_results: list[ObjectiveResult],
    quiz_score: float,        # 0.0 - 1.0
    time_seconds: int,
    estimated_minutes: int,
    mistake_count: int,
    threshold: float = 0.85,
) -> MasteryResult:
    
    objective_score = mean(r.passed for r in objective_results)
    time_ratio = min(time_seconds / (estimated_minutes * 60 * 2), 1.0)
    time_penalty = max(0, (time_ratio - 0.5) * 0.2)  # Small penalty for excessive time
    mistake_penalty = min(mistake_count * 0.02, 0.1)
    
    score = (
        objective_score * 0.60 +
        quiz_score * 0.25 +
        (1.0 - time_penalty) * 0.10 +
        (1.0 - mistake_penalty) * 0.05
    )
    
    passed = score >= threshold and objective_score >= 0.8
    return MasteryResult(score=score, passed=passed, weak_objectives=...)
```

## Mastery Gating
- Learner cannot start a lesson if prerequisites are not mastered.
- A world is considered "complete" when all lessons are at least "completed" (not necessarily mastered).
- A world is "mastered" when all lessons are mastered.
- The next world unlocks when the current world is "complete" AND a minimum mastery threshold is met.

## Weak Area Identification
After mastery evaluation, objectives with `passed = false` or low confidence are flagged:
- Added to the learner's "weak areas" list.
- Trigger targeted review items in the SRS engine.
- Suggest related quests or labs for remediation.

## Mastery Records
Every evaluation is stored in `mastery_records` for audit and analytics:
```python
class MasteryRecord(Base):
    user_id: int
    lesson_id: int
    objective_id: str
    passed: bool
    evidence: dict
    evaluated_at: datetime
```

## Retriggering Mastery
Learners can retake mastery checks. The highest score counts, but each attempt generates review items for failed objectives.
