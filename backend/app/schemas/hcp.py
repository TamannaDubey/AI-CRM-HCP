from pydantic import BaseModel, EmailStr


class HCPCreate(BaseModel):
    name: str
    specialty: str
    hospital: str
    city: str
    phone: str
    email: EmailStr


class HCPResponse(BaseModel):
    id: int
    name: str
    specialty: str
    hospital: str
    city: str
    phone: str
    email: EmailStr

    class Config:
        from_attributes = True