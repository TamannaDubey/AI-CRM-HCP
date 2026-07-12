from pydantic import BaseModel
from datetime import date


class FollowUpCreate(BaseModel):
    hcp_id: int
    followup_date: date
    purpose: str
    status: str