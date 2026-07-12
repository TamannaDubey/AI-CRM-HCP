from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.user import UserCreate, UserLogin
from app.services import auth_service

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/register")
def register(
    user:UserCreate,
    db:Session=Depends(get_db)
):

    return auth_service.register(db,user)


@router.post("/login")
def login(
    user: UserLogin,
    db: Session = Depends(get_db)
):

    result = auth_service.login(db, user)

    if not result:
        raise HTTPException(
            status_code=401,
            detail="Invalid Credentials"
        )

    return result