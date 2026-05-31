from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON
from app.db.base import Base


class Lab(Base):
    __tablename__ = "labs"

    id = Column(Integer, primary_key=True, index=True)
    world_id = Column(Integer, ForeignKey("worlds.id"), nullable=False)
    slug = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    lab_type = Column(String, nullable=False)
    scenario_config = Column(JSON, nullable=False)
    validation_rules = Column(JSON, nullable=False)
    hints = Column(JSON, default=list, nullable=False)
    time_limit_seconds = Column(Integer, nullable=True)
