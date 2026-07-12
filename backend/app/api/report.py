from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.followup import FollowUp

router = APIRouter(
    prefix="/report",
    tags=["Reports"]
)

@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):

    total_hcps = db.query(HCP).count()

    total_interactions = db.query(Interaction).count()

    pending = db.query(FollowUp).filter(
        FollowUp.status == "Pending"
    ).count()

    completed = db.query(FollowUp).filter(
        FollowUp.status == "Completed"
    ).count()

    return {
        "total_hcps": total_hcps,
        "total_interactions": total_interactions,
        "pending_followups": pending,
        "completed_followups": completed
    }