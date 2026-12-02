from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from app.database import get_db
from app.models_db import KnowledgeDocument
from app.services.rag_service import RAGService
from app.config import KNOWLEDGE_DIR
import shutil

router = APIRouter(prefix="/api/knowledge", tags=["Knowledge Base"])

@router.get("/documents")
def list_knowledge(db: Session = Depends(get_db)):
    RAGService.seed_initial_knowledge(db)
    return db.query(KnowledgeDocument).all()

@router.post("/search")
def search_knowledge(payload: dict, db: Session = Depends(get_db)):
    query = payload.get("query", "procedure for compressor high vibration")
    results = RAGService.search_knowledge(db, query)
    return {"query": query, "sources": results}

@router.post("/upload")
def upload_knowledge(title: str, category: str = "SOP", file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_path = KNOWLEDGE_DIR / file.filename
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    doc = KnowledgeDocument(
        title=title or file.filename,
        category=category,
        filename=file.filename,
        file_path=str(file_path),
        content_summary=f"Uploaded local document {file.filename} added to vector index.",
        vector_id=f"vec_{file.filename}"
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc
