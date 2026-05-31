import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../.."))

from sqlalchemy.orm import Session
from app.db.base import SessionLocal, Base, engine
from app.models.world import World
from app.models.lesson import Lesson
from app.models.quest import Quest
from app.models.skill import Skill
from app.models.achievement import Achievement


def seed_worlds(db: Session):
    worlds = [
        World(slug="survival", name="World 1: Survival", description="Terminal, navigation, files, and basic commands.", theme={"primary": "#00ff88", "bg": "#0a0f0d"}, order_index=1, unlock_requirements={}),
        World(slug="apprentice", name="World 2: Apprentice", description="Users, groups, permissions, and processes.", theme={"primary": "#00ccff", "bg": "#0a0f14"}, order_index=2, unlock_requirements={"world": "survival", "mastery": 0.6}),
        World(slug="operator", name="World 3: Operator", description="Networking, DNS, SSH, and logs.", theme={"primary": "#ffaa00", "bg": "#140f0a"}, order_index=3, unlock_requirements={"world": "apprentice", "mastery": 0.6}),
        World(slug="builder", name="World 4: Builder", description="Bash scripting, variables, loops, and automation.", theme={"primary": "#ff5555", "bg": "#140a0a"}, order_index=4, unlock_requirements={"world": "operator", "mastery": 0.6}),
        World(slug="administrator", name="World 5: Administrator", description="Package management, systemd, backups, and storage.", theme={"primary": "#aa66ff", "bg": "#0f0a14"}, order_index=5, unlock_requirements={"world": "builder", "mastery": 0.6}),
    ]
    db.add_all(worlds)
    db.commit()


def seed_lessons(db: Session):
    survival = db.query(World).filter(World.slug == "survival").first()
    if not survival:
        return

    lessons = [
        Lesson(
            world_id=survival.id,
            slug="terminal-basics",
            name="Terminal Basics",
            description="Your first steps into the Linux world.",
            order_index=1,
            content_blocks=[
                {"type": "story", "config": {"title": "The Awakening", "panels": [{"text": "You wake up in a digital realm. A cursor blinks before you."}]}},
                {"type": "visual", "config": {"type": "filesystem-map", "animation": "zoom-in"}},
                {"type": "practice", "config": {"objectives": ["navigate-to-home", "list-files"]}},
                {"type": "challenge", "config": {"objectives": ["navigate-to-etc", "list-hidden-files"]}},
                {"type": "quiz", "config": {"questions": [{"type": "mc", "text": "What does `pwd` do?", "options": ["Prints working directory", "Lists files", "Changes directory"], "answer": 0}]}},
            ],
            simulator_config={"cwd": "/home/novice", "env": {"USER": "novice", "HOME": "/home/novice"}, "filesystem": {}},
            objectives=[
                {"id": "navigate-to-home", "description": "Navigate to /home/novice", "validation_type": "command_pattern", "validation_config": {"pattern": "^cd /home/novice$"}},
                {"id": "list-files", "description": "List files in current directory", "validation_type": "command_pattern", "validation_config": {"pattern": "^ls$"}},
            ],
            mastery_threshold=0.85,
            estimated_minutes=10,
        ),
        Lesson(
            world_id=survival.id,
            slug="file-creation",
            name="File Creation & Deletion",
            description="Create, copy, move, and remove files.",
            order_index=2,
            content_blocks=[
                {"type": "story", "config": {"title": "The Scribe", "panels": [{"text": "Every journey needs a map. Learn to create your own."}]}},
                {"type": "practice", "config": {"objectives": ["create-file", "copy-file"]}},
                {"type": "challenge", "config": {"objectives": ["move-file", "delete-file"]}},
            ],
            simulator_config={"cwd": "/home/novice", "env": {"USER": "novice", "HOME": "/home/novice"}, "filesystem": {}},
            objectives=[
                {"id": "create-file", "description": "Create a file with touch", "validation_type": "command_pattern", "validation_config": {"pattern": "^touch "}},
                {"id": "copy-file", "description": "Copy a file with cp", "validation_type": "command_pattern", "validation_config": {"pattern": "^cp "}},
            ],
            mastery_threshold=0.85,
            estimated_minutes=12,
        ),
    ]
    db.add_all(lessons)
    db.commit()


def seed_quests(db: Session):
    survival = db.query(World).filter(World.slug == "survival").first()
    if not survival:
        return

    quests = [
        Quest(
            world_id=survival.id,
            slug="recover-map",
            name="Recover the Lost Map",
            description="A file has gone missing. Find and restore it.",
            quest_type="investigate",
            scenario_config={
                "narrative": "The village map was accidentally moved to an unknown directory.",
                "initial_state": {},
                "hints": [{"text": "Try searching with find", "xp_penalty": 5}],
            },
            objectives=[{"id": "find-map", "description": "Locate map.txt"}, {"id": "return-map", "description": "Move it back to /home/novice"}],
            rewards={"xp": 100, "skill_points": {"navigation": 10}},
            difficulty=1,
        ),
    ]
    db.add_all(quests)
    db.commit()


def seed_skills(db: Session):
    skills = [
        Skill(slug="navigation", name="Navigation", description="Moving through the filesystem", category="fundamentals", tree_position={"x": 0, "y": 0}),
        Skill(slug="file-management", name="File Management", description="Creating, copying, and deleting files", category="fundamentals", tree_position={"x": 1, "y": 0}),
        Skill(slug="permissions", name="Permissions", description="Understanding access control", category="fundamentals", tree_position={"x": 2, "y": 1}),
        Skill(slug="processes", name="Processes", description="Managing running programs", category="fundamentals", tree_position={"x": 1, "y": 2}),
        Skill(slug="networking", name="Networking", description="TCP/IP, DNS, and connections", category="networking", tree_position={"x": 3, "y": 0}),
        Skill(slug="bash", name="Bash Scripting", description="Automation and scripting", category="automation", tree_position={"x": 3, "y": 2}),
    ]
    db.add_all(skills)
    db.commit()


def seed_achievements(db: Session):
    achievements = [
        Achievement(slug="first_command", name="First Command", description="Execute your first command", icon="terminal", category="progression", unlock_condition={"type": "command_count", "count": 1}),
        Achievement(slug="explorer", name="Explorer", description="Visit 5 different directories", icon="compass", category="exploration", unlock_condition={"type": "command_count", "command": "cd", "count": 5}),
        Achievement(slug="file_creator", name="File Creator", description="Create 10 files", icon="file-plus", category="progression", unlock_condition={"type": "command_count", "command": "touch", "count": 10}),
    ]
    db.add_all(achievements)
    db.commit()


def seed_all():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_worlds(db)
        seed_lessons(db)
        seed_quests(db)
        seed_skills(db)
        seed_achievements(db)
        print("Seed complete.")
    finally:
        db.close()


if __name__ == "__main__":
    seed_all()
