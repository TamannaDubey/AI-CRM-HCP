from pydantic import BaseModel
from datetime import date, time


class InteractionCreate(BaseModel):
    hcp_id: int

    interaction_type: str

    interaction_date: date

    interaction_time: time

    attendees: str

    topics_discussed: str

    materials_shared: str

    samples_distributed: str

    sentiment: str

    outcomes: str

    follow_up_actions: str