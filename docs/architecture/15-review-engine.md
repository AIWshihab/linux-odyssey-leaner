# Linux Odyssey — Review Engine Architecture

## Purpose
The Review Engine implements a Spaced Repetition System (SRS) to maximize long-term retention of commands, concepts, and mistake patterns. It is based on the SM-2 algorithm with adaptations for skill-based learning.

## Review Item Types
1. **Command Recall**: "What command lists all files including hidden ones?"
2. **Conceptual**: "What does the sticky bit do on a directory?"
3. **Mistake Remediation**: "You previously ran `chmod 777` on `/etc`. Why is this dangerous?"
4. **Output Prediction**: "What is the output of `ls -ld /tmp`?"
5. **Scenario**: "A user cannot read a file. What do you check first?"

## Item Generation
Review items are generated automatically:
- On lesson completion: Extract key commands and concepts.
- On mistake: Create a remediation item for the specific error.
- On mastery failure: Create items for weak objectives.
- On quest completion: Create scenario-based items.

## SM-2 Algorithm
```python
def sm2_schedule(quality: int, repetitions: int, ef: float, interval: int):
    # quality: 0-5 (0=complete blackout, 5=perfect response)
    if quality < 3:
        repetitions = 0
        interval = 1
    else:
        if repetitions == 0:
            interval = 1
        elif repetitions == 1:
            interval = 6
        else:
            interval = round(interval * ef)
        repetitions += 1
    
    ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    ef = max(1.3, ef)
    
    next_review = now + timedelta(days=interval)
    return repetitions, ef, interval, next_review
```

## Daily Review Session
- The learner sees a "Daily Review" card on the dashboard with the count of due items.
- Review sessions are capped at 20 items to prevent fatigue.
- Items are ordered: mistake remediation first, then weak concepts, then routine maintenance.
- Each item requires a self-assessed quality (0-5). The UI uses a 3-button shortcut (Hard/Good/Easy) mapped to 2/4/5.

## Backend Schema
```python
class ReviewItem(Base):
    user_id = Column(Integer, ForeignKey("users.id"))
    content_type = Column(String, nullable=False)  # command, concept, mistake, scenario
    content_key = Column(String, nullable=False)
    question_data = Column(JSON, nullable=False)
    ef = Column(Float, default=2.5)
    interval = Column(Integer, default=0)
    repetitions = Column(Integer, default=0)
    next_review_at = Column(DateTime, nullable=False)
    last_review_at = Column(DateTime, nullable=True)
```

## Integration with Mastery
- If a learner fails a review item 3 times consecutively, the associated lesson objective is marked as "degraded".
- Degraded objectives trigger a "Refresher" mini-lesson (3-5 minutes) that must be completed before advancing in dependent areas.
