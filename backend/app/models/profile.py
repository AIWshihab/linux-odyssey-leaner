from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    current_world_id = Column(Integer, ForeignKey("worlds.id"), nullable=True)
    current_level = Column(Integer, default=1, nullable=False)
    total_xp = Column(Integer, default=0, nullable=False)
    title = Column(String, default="Terminal Novice", nullable=False)
    avatar_config = Column(JSON, default=dict, nullable=False)
    settings = Column(JSON, default=dict, nullable=False)
    streak_days = Column(Integer, default=0, nullable=False)
    last_activity_at = Column(DateTime(timezone=True), nullable=True)

    user = relationship("User", back_populates="profile")
