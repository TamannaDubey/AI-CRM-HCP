from sqlalchemy.orm import Session
from app.models.interaction import Interaction
from app.models.hcp import HCP

def create_interaction(db: Session, data):

    interaction = Interaction(**data.model_dump())

    db.add(interaction)

    db.commit()

    db.refresh(interaction)

    return interaction


def get_all_interactions(db: Session):

    results = (
        db.query(
            Interaction,
            HCP.name
        )
        .join(
            HCP,
            Interaction.hcp_id == HCP.id
        )
        .all()
    )
    print(results) 
    interactions = []

    for interaction, doctor_name in results:

        interactions.append({

            "id": interaction.id,

            "hcp_id": interaction.hcp_id,

            "hcp_name": doctor_name,

            "interaction_type": interaction.interaction_type,

            "interaction_date": interaction.interaction_date,

            "interaction_time": interaction.interaction_time,

            "attendees": interaction.attendees,

            "topics_discussed": interaction.topics_discussed,

            "materials_shared": interaction.materials_shared,

            "samples_distributed": interaction.samples_distributed,

            "sentiment": interaction.sentiment,

            "outcomes": interaction.outcomes,

            "follow_up_actions": interaction.follow_up_actions

        })

    return interactions


def get_interaction(db: Session, interaction_id):

    return db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()


def update_interaction(db, interaction_id, data):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return None

    for key, value in data.model_dump().items():
        setattr(interaction, key, value)

    db.commit()

    db.refresh(interaction)

    return interaction


def delete_interaction(db, interaction_id):

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return False

    db.delete(interaction)

    db.commit()

    return True