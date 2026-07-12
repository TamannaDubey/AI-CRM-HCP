from sqlalchemy.orm import Session
from app.models.interaction import Interaction
from app.models.followup import FollowUp
from app.models.hcp import HCP

def generate_insights(db: Session):

    interactions = db.query(Interaction).all()
    followups = db.query(FollowUp).all()

    positive = 0
    negative = 0

    doctor_count = {}

    for i in interactions:

        if i.sentiment:

            if i.sentiment.lower() == "positive":
                positive += 1

            elif i.sentiment.lower() == "negative":
                negative += 1

        doctor_count[i.hcp_id] = doctor_count.get(i.hcp_id, 0) + 1

    pending = len([f for f in followups if f.status == "Pending"])

    top_hcp = None

    if doctor_count:

        top_id = max(doctor_count, key=doctor_count.get)

        doctor = db.query(HCP).filter(HCP.id == top_id).first()

        if doctor:
            top_hcp = doctor.name

    return {

        "top_doctor": top_hcp,

        "positive": positive,

        "negative": negative,

        "pending_followups": pending,

        "total_interactions": len(interactions)

    }