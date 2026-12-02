from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models_db import AgentTask
from app.services.agent import AgentEngine
from app.services.model_router import ModelRouter

router = APIRouter(prefix="/api/agent", tags=["Agent"])

@router.get("/tasks")
def list_tasks(db: Session = Depends(get_db)):
    tasks = db.query(AgentTask).order_by(AgentTask.created_at.desc()).all()
    return tasks

@router.post("/task")
def create_task(payload: dict, db: Session = Depends(get_db)):
    desc = payload.get("task", "Analyze inspection report and prepare approval note")
    doc_id = payload.get("document_id")
    output_type = payload.get("output_type", "Approval Note")

    task = AgentTask(
        task_description=desc,
        document_id=doc_id,
        output_type=output_type,
        status="Running"
    )
    db.add(task)
    db.commit()
    db.refresh(task)

    # Execute workflow synchronously for fast interactive UI demo response
    result = AgentEngine.run_agent_workflow(db, task.id)
    return result

@router.get("/{task_id}/status")
def get_task_status(task_id: int, db: Session = Depends(get_db)):
    task = db.query(AgentTask).filter(AgentTask.id == task_id).first()
    if not task:
        return {"error": "Task not found"}
    return task

@router.post("/route-model")
def route_model(payload: dict):
    task = payload.get("task", "")
    doc_type = payload.get("document_type", "pdf")
    return ModelRouter.select_model(task, doc_type)
