# Linux Odyssey — Skill Tree Architecture

## Purpose
The skill tree provides a visual, progressive map of all Linux competencies. It shows the learner where they are, where they've been, and what unlocks next. Dependencies create a sense of purpose for foundational learning.

## Tree Structure
The tree is a directed acyclic graph (DAG) rendered as a radial/cluster layout.

### Categories (Roots)
- Linux Fundamentals
- Filesystem Mastery
- Process Management
- Networking
- Bash & Automation
- System Administration
- Containers & Virtualization
- Security & Hardening
- Performance & Debugging
- Linux Internals

### Node Schema
```typescript
interface SkillNode {
  id: string;
  name: string;
  description: string;
  category: string;
  maxLevel: number;
  position: { x: number; y: number };
  prerequisites: string[];
  unlocks: string[];
  lessons: string[];      // Lesson slugs that contribute XP
  quests: string[];       // Quest slugs that contribute XP
  color: string;
}
```

### Levels
Each skill has 5 levels:
| Level | Name | Meaning |
|-------|------|---------|
| 0 | Locked | Not yet available |
| 1 | Novice | First exposure |
| 2 | Familiar | Can use with reference |
| 3 | Proficient | Can use independently |
| 4 | Expert | Can teach others |
| 5 | Master | Deep intuition |

## XP Accumulation
XP flows into skill nodes from:
- Lesson completion (base XP)
- Quest completion (bonus XP)
- Lab completion (bonus XP)
- Command usage in sandbox (micro-XP)
- Review accuracy (maintenance XP)

Formula:
```
skill_xp += base_reward * mastery_multiplier * speed_multiplier * difficulty_bonus
```

## Dependency Rules
- A node is **locked** if any prerequisite has `level < 1`.
- A node is **available** if all prerequisites have `level >= 1`.
- A node is **in_progress** if `level >= 1` and `level < maxLevel`.
- A node is **mastered** if `level == maxLevel`.

## Visualization
- **Canvas-based** rendering for 60fps pan/zoom with hundreds of nodes.
- **Connections**: Quadratic bezier curves. Locked = dashed gray; Available = solid colored; Mastered = glowing gold.
- **Nodes**: Hexagons with progress arcs. Size scales with level.
- **Interactivity**: Hover for tooltip; click to open detail panel with contributing lessons and current progress.
- **Animation**: New unlocks trigger a particle burst along connecting lines.

## Backend Schema
```python
class Skill(Base):
    id = Column(Integer, primary_key=True)
    slug = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    tree_position = Column(JSON, nullable=False)
    max_level = Column(Integer, default=5)

class SkillDependency(Base):
    id = Column(Integer, primary_key=True)
    skill_id = Column(Integer, ForeignKey("skills.id"))
    prerequisite_skill_id = Column(Integer, ForeignKey("skills.id"))

class UserSkill(Base):
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    skill_id = Column(Integer, ForeignKey("skills.id"))
    level = Column(Integer, default=0)
    xp = Column(Integer, default=0)
```
