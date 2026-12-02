from fastapi import APIRouter
from app.services.security_monitor import SecurityMonitor

router = APIRouter(prefix="/api", tags=["Health"])

@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "system": "SOVEREIGN AI WORKBENCH",
        "organization": "Mangalore Refinery and Petrochemicals Limited (MRPL)",
        "security_mode": "LOCAL / OFFLINE",
        "version": "1.0.0-PROTOTYPE"
    }
