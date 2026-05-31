from sqlalchemy.orm import Session
from app.models.user import User
from app.models.profile import Profile
from app.core.security import get_password_hash


def create_user(db: Session, username: str, passphrase: str | None) -> User:
    user = User(
        username=username,
        passphrase_hash=get_password_hash(passphrase) if passphrase else None,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    profile = Profile(user_id=user.id)
    db.add(profile)
    db.commit()

    return user


def get_user_by_username(db: Session, username: str) -> User | None:
    return db.query(User).filter(User.username == username).first()


def get_user_by_id(db: Session, user_id: int) -> User | None:
    return db.query(User).filter(User.id == user_id).first()
