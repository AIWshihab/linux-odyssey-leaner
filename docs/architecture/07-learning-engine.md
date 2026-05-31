# Linux Odyssey — Learning Engine Architecture

## Purpose
The Learning Engine orchestrates the pedagogical flow of every lesson. It ensures the learner progresses through evidence-based stages: story → visualization → guided practice → challenge → quiz → mastery check.

## Lesson State Machine

```
         ┌──────────┐
    ┌────┤  LOCKED  ├────┐
    │    └──────────┘    │ unlock
    │         │            │ (prereqs met)
    │    ┌────▼────┐
    │    │ INTRO   │
    │    └────┬────┘
    │         │ auto-advance
    │    ┌────▼────┐
    │    │ STORY   │
    │    └────┬────┘
    │         │ continue
    │    ┌────▼────┐
    │    │ VISUAL  │
    │    └────┬────┘
    │         │ interact + continue
    │    ┌────▼────┐
    │    │ PRACTICE│
    │    └────┬────┘
    │         │ objectives met
    │    ┌────▼────┐
    │    │CHALLENGE│
    │    └────┬────┘
    │         │ success
    │    ┌────▼────┐
    │    │  QUIZ   │
    │    └────┬────┘
    │         │ score >= threshold
    │    ┌────▼────┐
    │    │ MASTERY │
    │    └────┬────┘
    │         │ passed
    │    ┌────▼────┐
    └────┤COMPLETE │
         └─────────┘
```

## Stage Specifications

### 1. Story Introduction
- **Goal**: Create narrative context and emotional engagement.
- **Format**: Comic-style panels with characters, dialogue, and world-building.
- **Data**: `content_blocks.story` is an array of `{ image, text, speaker }`.
- **Interaction**: Click/space to advance. No failure possible.

### 2. Visual Explanation
- **Goal**: Build intuitive mental models of abstract concepts.
- **Format**: Interactive animation tied to the lesson concept.
- **Examples**:
  - `cd` → Camera zooms through a 3D filesystem tree.
  - `chmod` → Animated gates locking/unlocking on file icons.
  - `ps` → Creatures appearing in a process arena.
- **Data**: `content_blocks.visual` contains `type`, `config`, and `interaction_points`.
- **Interaction**: Learner must trigger key interactions (click, hover, type) before advancing.

### 3. Guided Practice
- **Goal**: First successful execution with scaffolding.
- **Format**: Terminal with hints, auto-complete suggestions, and forgiving parser.
- **Data**: `objectives` list with `validation_type = "command_pattern"`.
- **Interaction**: Learner types commands. Real-time objective checking. Mistakes trigger gentle correction, not failure.
- **Scaffold Fading**: Hints reduce with each retry within the stage.

### 4. Challenge
- **Goal**: Independent application without scaffolding.
- **Format**: Same terminal, no hints. Objectives must be met in order.
- **Data**: Challenge-specific objectives (subset or extension of practice).
- **Interaction**: Mistakes are logged. Three mistakes on the same objective trigger a micro-review (2-minute visual recap).

### 5. Quiz
- **Goal**: Active recall of declarative knowledge.
- **Format**: 3-5 questions per lesson.
- **Types**:
  - Multiple choice (command output prediction)
  - Fill-in-the-blank (command completion)
  - Ordering (pipeline steps)
  - Matching (commands → descriptions)
- **Data**: `content_blocks.quiz` array.
- **Pass Threshold**: Configurable per lesson (default 80%).

### 6. Mastery Check
- **Goal**: Validate durable skill acquisition.
- **Format**: Timed execution of core objectives + quiz score combined.
- **Data**: Mastery rubric weights objectives (60%), quiz (25%), time (15%).
- **Gate**: Score must exceed `lesson.mastery_threshold`. If failed, learner returns to Practice stage with targeted weak-area review.

## Content Block Schema
```typescript
interface ContentBlock {
  type: "story" | "visual" | "practice" | "challenge" | "quiz" | "mastery";
  config: StoryConfig | VisualConfig | PracticeConfig | QuizConfig | MasteryConfig;
}
```

## Objective Validation Types
| Type | Description | Example |
|------|-------------|---------|
| `command_pattern` | Regex match on executed command | `^cd\s+/etc$` |
| `command_output` | Match on command output substring | Contains `passwd` |
| `state_assertion` | Filesystem/process state check | File `report.txt` exists in `/home` |
| `sequence` | Multiple commands in order | `mkdir` then `cd` then `touch` |
| `no_mistake` | Complete objective without specific error | No `Permission denied` |

## Learning Engine Service
```python
def get_lesson_payload(db, user_id, lesson_slug):
    # Returns lesson content + current user state + locked/unlocked status
    
def process_lesson_event(db, user_id, lesson_slug, event):
    # Handles terminal events, objective checks, stage transitions
    
def evaluate_lesson_mastery(db, user_id, lesson_slug, submission):
    # Computes mastery score, updates progress, schedules reviews
```
