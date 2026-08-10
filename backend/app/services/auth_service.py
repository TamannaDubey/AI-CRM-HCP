from sqlalchemy.orm import Session
from passlib.context import CryptContext
import bcrypt
from app.models.user import User
from app.utils.security import create_access_token

print("BCRYPT VERSION:", bcrypt.__version__)

pwd = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def register(db: Session, data):

    # Hash password
    hashed_password = pwd.hash(data.password)

    # Create user
    user = User(
        username=data.username,
        email=data.email,
        password=hashed_password
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


def login(db: Session, data):

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        return None

    if not pwd.verify(
        data.password,
        user.password
    ):
        return None

    access_token = create_access_token(
        {
            "sub": user.email,
            "username": user.username
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "username": user.username
    }