import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, JSON
from app.database import Base

class DocumentRecord(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    file_path = Column(String)
    file_type = Column(String)
    file_size = Column(Integer)
    page_count = Column(Integer, default=1)
    status = Column(String, default="Ready")
    is_confidential = Column(Boolean, default=True)
    extracted_text = Column(Text, nullable=True)
    metadata_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class KnowledgeDocument(Base):
    __tablename__ = "knowledge_documents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    category = Column(String, default="SOP")
    filename = Column(String)
    file_path = Column(String)
    content_summary = Column(Text)
    vector_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AgentTask(Base):
    __tablename__ = "agent_tasks"

    id = Column(Integer, primary_key=True, index=True)
    task_description = Column(Text)
    document_id = Column(Integer, nullable=True)
    output_type = Column(String, default="Approval Note")
    status = Column(String, default="Pending")
    selected_model = Column(String, default="General Reasoning Model")
    model_reasoning = Column(Text, nullable=True)
    plan_steps = Column(JSON, nullable=True)
    findings_extracted = Column(JSON, nullable=True)
    sop_matches = Column(JSON, nullable=True)
    generated_file_path = Column(String, nullable=True)
    generated_file_type = Column(String, nullable=True)
    verification_status = Column(String, default="VERIFIED")
    verification_details = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class AuditEvent(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    action = Column(String)
    details = Column(Text)
    security_flag = Column(String, default="LOCAL_ONLY")
    external_calls_count = Column(Integer, default=0)
