from sqlalchemy.orm import Session
from app.models.user import User
from app.utils.security import create_access_token
import bcrypt


def register(db, data):

    hashed_password = bcrypt.hashpw(
        data.password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    user = User(
        username=data.username,
        email=data.email,
        password=hashed_password
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


def login(db, data):

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        return None

    password_valid = bcrypt.checkpw(
        data.password.encode("utf-8"),
        user.password.encode("utf-8")
    )

    if not password_valid:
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