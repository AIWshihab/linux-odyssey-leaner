from sqlalchemy import Column, Integer, String, Text, ForeignKey, Float, JSON
from sqlalchemy.orm import relationship
from app.db.base import Base


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    world_id = Column(Integer, ForeignKey("worlds.id"), nullable=False)
    slug = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    order_index = Column(Integer, nullable=False)
    content_blocks = Column(JSON, nullable=False)
    simulator_config = Column(JSON, nullable=False)
    objectives = Column(JSON, nullable=False)
    mastery_threshold = Column(Float, default=0.85, nullable=False)
    estimated_minutes = Column(Integer, default=15, nullable=False)
    unlock_requirements = Column(JSON, default=list, nullable=False)

    world = relationship("World")
