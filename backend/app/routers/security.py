from fastapi import APIRouter
from app.services.security_monitor import SecurityMonitor

router = APIRouter(prefix="/api/security", tags=["Security"])

@router.get("/status")
def get_security_status():
    return SecurityMonitor.get_status()
