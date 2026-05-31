from enum import Enum


class ContentType(str, Enum):
    LESSON = "lesson"
    QUEST = "quest"
    LAB = "lab"
    PROJECT = "project"


class ProgressStatus(str, Enum):
    LOCKED = "locked"
    AVAILABLE = "available"
    STARTED = "started"
    COMPLETED = "completed"
    MASTERED = "mastered"


class EventType(str, Enum):
    COMMAND = "command"
    MISTAKE = "mistake"
    COMPLETION = "completion"
    REVIEW = "review"
    FLOW_EXIT = "flow_exit"
    HINT = "hint"
    ACHIEVEMENT = "achievement"


class ReviewContentType(str, Enum):
    COMMAND = "command"
    CONCEPT = "concept"
    MISTAKE = "mistake"
    SCENARIO = "scenario"


DEFAULT_MASTERY_THRESHOLD = 0.85
MAX_REVIEW_SESSION_SIZE = 20
