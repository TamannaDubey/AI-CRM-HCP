from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.interaction import Interaction
from app.database.database import get_db

from app.schemas.interaction import InteractionCreate

from app.services import interaction_service

router = APIRouter(
    prefix="/interaction",
    tags=["Interaction"]
)


@router.post("/")
def create(data: InteractionCreate,
           db: Session = Depends(get_db)):

    return interaction_service.create_interaction(db, data)


@router.get("/")
def get_all(db: Session = Depends(get_db)):

    return interaction_service.get_all_interactions(db)


@router.get("/{interaction_id}")
def get_one(interaction_id: int,
            db: Session = Depends(get_db)):

    interaction = interaction_service.get_interaction(
        db,
        interaction_id
    )

    if not interaction:
        raise HTTPException(404, "Interaction not found")

    return interaction


@router.put("/{interaction_id}")
def update_interaction(
    interaction_id: int,
    interaction: InteractionCreate,
    db: Session = Depends(get_db),
):

    updated = interaction_service.update_interaction(
        db,
        interaction_id,
        interaction
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    return updated


@router.delete("/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if interaction is None:
        raise HTTPException(
            status_code=404,
            detail="Interaction not found"
        )

    db.delete(interaction)

    db.commit()

    return {
        "message": "Interaction Deleted Successfully"
    }