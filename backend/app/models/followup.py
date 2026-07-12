from sqlalchemy import Column, Integer, String, Date, ForeignKey
from app.database.database import Base


class FollowUp(Base):
    __tablename__ = "followups"

    id = Column(Integer, primary_key=True, index=True)

    hcp_id = Column(Integer, ForeignKey("hcps.id"))

    followup_date = Column(Date)

    purpose = Column(String)

    status = Column(String)