from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.schemas.hcp import HCPCreate
from app.services import hcp_service

router = APIRouter(
    prefix="/hcp",
    tags=["HCP"]
)


@router.post("/")
def create_hcp(data: HCPCreate, db: Session = Depends(get_db)):
    return hcp_service.create_hcp(db, data)


@router.get("/")
def get_all(db: Session = Depends(get_db)):
    return hcp_service.get_all_hcps(db)


@router.get("/{hcp_id}")
def get_one(hcp_id: int, db: Session = Depends(get_db)):
    hcp = hcp_service.get_hcp(db, hcp_id)

    if not hcp:
        raise HTTPException(404, "HCP not found")

    return hcp


@router.put("/{hcp_id}")
def update(hcp_id: int, data: HCPCreate, db: Session = Depends(get_db)):
    hcp = hcp_service.update_hcp(db, hcp_id, data)

    if not hcp:
        raise HTTPException(404, "HCP not found")

    return hcp


@router.delete("/{hcp_id}")
def delete(hcp_id: int, db: Session = Depends(get_db)):
    deleted = hcp_service.delete_hcp(db, hcp_id)

    if not deleted:
        raise HTTPException(404, "HCP not found")

    return {"message": "Deleted successfully"}