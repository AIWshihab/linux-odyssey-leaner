from sqlalchemy import Column, Integer, String, ForeignKey, Boolean, DateTime, JSON
from sqlalchemy.sql import func
from app.db.base import Base


class MasteryRecord(Base):
    __tablename__ = "mastery_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    lesson_id = Column(Integer, ForeignKey("lessons.id"), nullable=False)
    objective_id = Column(String, nullable=False)
    passed = Column(Boolean, default=False, nullable=False)
    evidence = Column(JSON, default=dict, nullable=False)
    evaluated_at = Column(DateTime(timezone=True), server_default=func.now())
