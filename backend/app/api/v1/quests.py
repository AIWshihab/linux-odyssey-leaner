from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.dependencies import get_current_user
from app.models.user import User

router = APIRouter()


@router.get("")
def list_quests(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return {"success": True, "data": []}
