from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Float
from app.db.base import Base


class ReviewItem(Base):
    __tablename__ = "review_items"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    content_type = Column(String, nullable=False)
    content_key = Column(String, nullable=False)
    question_data = Column(String, nullable=False)
    ef = Column(Float, default=2.5, nullable=False)
    interval = Column(Integer, default=0, nullable=False)
    repetitions = Column(Integer, default=0, nullable=False)
    next_review_at = Column(DateTime(timezone=True), nullable=False)
    last_review_at = Column(DateTime(timezone=True), nullable=True)
