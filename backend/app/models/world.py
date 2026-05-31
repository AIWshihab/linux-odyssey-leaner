from sqlalchemy import Column, Integer, String, Text, JSON
from app.db.base import Base


class World(Base):
    __tablename__ = "worlds"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    theme = Column(JSON, nullable=False)
    order_index = Column(Integer, nullable=False)
    unlock_requirements = Column(JSON, default=dict, nullable=False)
