from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, JSON
from sqlalchemy.sql import func
from app.db.base import Base


class SimulatorState(Base):
    __tablename__ = "simulator_states"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    state_type = Column(String, nullable=False)
    context_id = Column(String, nullable=True)
    filesystem = Column(JSON, nullable=False)
    env = Column(JSON, nullable=False)
    processes = Column(JSON, nullable=False)
    network = Column(JSON, nullable=True)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
