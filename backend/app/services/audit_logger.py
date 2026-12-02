import datetime
from sqlalchemy.orm import Session
from app.models_db import AuditEvent

class AuditLogger:
    @staticmethod
    def log(db: Session, action: str, details: str, security_flag: str = "LOCAL_ONLY", external_calls: int = 0):
        event = AuditEvent(
            timestamp=datetime.datetime.utcnow(),
            action=action,
            details=details,
            security_flag=security_flag,
            external_calls_count=external_calls
        )
        db.add(event)
        db.commit()
        db.refresh(event)
        return event

    @staticmethod
    def get_logs(db: Session, limit: int = 50):
        return db.query(AuditEvent).order_by(AuditEvent.timestamp.desc()).limit(limit).all()
