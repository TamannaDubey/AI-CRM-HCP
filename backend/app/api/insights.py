from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services import insight_service

router = APIRouter(
    prefix="/insights",
    tags=["AI Insights"]
)

@router.get("/")
def get_insights(db: Session = Depends(get_db)):
    return insight_service.generate_insights(db)