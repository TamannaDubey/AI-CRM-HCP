from sqlalchemy.orm import Session
from app.models.followup import FollowUp
from app.models.hcp import HCP


def create_followup(db: Session, data):

    followup = FollowUp(**data.model_dump())

    db.add(followup)

    db.commit()

    db.refresh(followup)

    return followup


def get_all_followups(db: Session):

    results = (
        db.query(
            FollowUp,
            HCP.name
        )
        .join(
            HCP,
            FollowUp.hcp_id == HCP.id
        )
        .all()
    )

    followups = []

    for followup, doctor_name in results:

        followups.append({

            "id": followup.id,

            "hcp_id": followup.hcp_id,

            "hcp_name": doctor_name,

            "followup_date": followup.followup_date,

            "purpose": followup.purpose,

            "status": followup.status

        })

    return followups


def get_followup(db: Session, followup_id):

    return db.query(FollowUp).filter(
        FollowUp.id == followup_id
    ).first()


def update_followup(db, followup_id, data):

    followup = db.query(FollowUp).filter(
        FollowUp.id == followup_id
    ).first()

    if not followup:
        return None

    for key, value in data.model_dump().items():
        setattr(followup, key, value)

    db.commit()

    db.refresh(followup)

    return followup


def delete_followup(db, followup_id):

    followup = db.query(FollowUp).filter(
        FollowUp.id == followup_id
    ).first()

    if not followup:
        return False

    db.delete(followup)

    db.commit()

    return True