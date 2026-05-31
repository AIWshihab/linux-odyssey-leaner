from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON
from app.db.base import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    world_id = Column(Integer, ForeignKey("worlds.id"), nullable=False)
    slug = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    steps = Column(JSON, nullable=False)
    deliverables = Column(JSON, nullable=False)
    rewards = Column(JSON, nullable=False)
