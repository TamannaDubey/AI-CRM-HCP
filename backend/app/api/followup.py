from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.followup import FollowUpCreate
from app.models.followup import FollowUp
from app.services import followup_service

router = APIRouter(
    prefix="/followup",
    tags=["FollowUp"]
)


@router.post("/")
def create(
    data: FollowUpCreate,
    db: Session = Depends(get_db)
):
    return followup_service.create_followup(db, data)


@router.get("/")
def get_all(
    db: Session = Depends(get_db)
):
    return followup_service.get_all_followups(db)


@router.get("/{followup_id}")
def get_one(
    followup_id: int,
    db: Session = Depends(get_db)
):

    followup = followup_service.get_followup(
        db,
        followup_id
    )

    if not followup:
        raise HTTPException(
            status_code=404,
            detail="FollowUp not found"
        )

    return followup


@router.put("/{followup_id}")
def update(
    followup_id: int,
    data: FollowUpCreate,
    db: Session = Depends(get_db)
):

    updated = followup_service.update_followup(
        db,
        followup_id,
        data
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="FollowUp not found"
        )

    return updated


@router.delete("/{followup_id}")
def delete(
    followup_id: int,
    db: Session = Depends(get_db)
):

    deleted = followup_service.delete_followup(
        db,
        followup_id
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="FollowUp not found"
        )

    return {
        "message": "FollowUp Deleted Successfully"
    }