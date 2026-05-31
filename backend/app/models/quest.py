from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON
from app.db.base import Base


class Quest(Base):
    __tablename__ = "quests"

    id = Column(Integer, primary_key=True, index=True)
    world_id = Column(Integer, ForeignKey("worlds.id"), nullable=False)
    lesson_id = Column(Integer, ForeignKey("lessons.id"), nullable=True)
    slug = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    quest_type = Column(String, nullable=False)
    scenario_config = Column(JSON, nullable=False)
    objectives = Column(JSON, nullable=False)
    rewards = Column(JSON, nullable=False)
    difficulty = Column(Integer, default=1, nullable=False)
