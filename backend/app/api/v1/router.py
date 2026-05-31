from fastapi import APIRouter
from app.api.v1 import auth, users, worlds, lessons, quests, labs, projects, skills, achievements, progress, mastery, reviews, analytics, terminal

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(worlds.router, prefix="/worlds", tags=["worlds"])
api_router.include_router(lessons.router, prefix="/lessons", tags=["lessons"])
api_router.include_router(quests.router, prefix="/quests", tags=["quests"])
api_router.include_router(labs.router, prefix="/labs", tags=["labs"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(skills.router, prefix="/skills", tags=["skills"])
api_router.include_router(achievements.router, prefix="/achievements", tags=["achievements"])
api_router.include_router(progress.router, prefix="/progress", tags=["progress"])
api_router.include_router(mastery.router, prefix="/mastery", tags=["mastery"])
api_router.include_router(reviews.router, prefix="/reviews", tags=["reviews"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
api_router.include_router(terminal.router, prefix="/terminal", tags=["terminal"])
