from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.models.lesson import Lesson

router = APIRouter()


@router.get("")
def list_lessons(world_id: int = None, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    q = db.query(Lesson)
    if world_id:
        q = q.filter(Lesson.world_id == world_id)
    lessons = q.order_by(Lesson.order_index).all()
    return {"success": True, "data": lessons}


@router.get("/{slug}")
def get_lesson(slug: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    lesson = db.query(Lesson).filter(Lesson.slug == slug).first()
    if not lesson:
        return {"success": False, "error": {"code": "NOT_FOUND", "message": "Lesson not found"}}
    return {"success": True, "data": lesson}
