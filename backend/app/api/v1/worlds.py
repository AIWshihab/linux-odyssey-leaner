from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.dependencies import get_current_user
from app.models.user import User
from app.models.world import World

router = APIRouter()


@router.get("")
def list_worlds(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    worlds = db.query(World).order_by(World.order_index).all()
    return {"success": True, "data": worlds}


@router.get("/{slug}")
def get_world(slug: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    world = db.query(World).filter(World.slug == slug).first()
    if not world:
        return {"success": False, "error": {"code": "NOT_FOUND", "message": "World not found"}}
    return {"success": True, "data": world}
