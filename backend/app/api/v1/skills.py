from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.dependencies import get_current_user
from app.models.user import User

router = APIRouter()

