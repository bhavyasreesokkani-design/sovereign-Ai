from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.audit_logger import AuditLogger

router = APIRouter(prefix="/api/audit", tags=["Audit Log"])

@router.get("/logs")
def get_audit_logs(limit: int = 50, db: Session = Depends(get_db)):
    return AuditLogger.get_logs(db, limit)
