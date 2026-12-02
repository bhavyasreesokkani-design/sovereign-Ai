import os
from pathlib import Path
from sqlalchemy.orm import Session
from app.models_db import KnowledgeDocument

class RAGService:
    @staticmethod
    def seed_initial_knowledge(db: Session):
        """Seed fictional MRPL SOPs into the knowledge base if empty."""
        count = db.query(KnowledgeDocument).count()
        if count == 0:
            sops = [
                {
                    "title": "SOP-MRPL-MNT-042: High-Vibration Centrifugal Compressor Emergency Standard",
                    "category": "Maintenance SOP",
                    "filename": "SOP_MRPL_MNT_042_Compressors.pdf",
                    "content_summary": (
                        "Section 4.1: If drive-end bearing temperature exceeds 80°C or overall vibration velocity exceeds 7.1 mm/s RMS (ISO 10816 Zone C), "
                        "the asset must be scheduled for controlled shutdown within 48 hours. "
                        "Mandatory steps: 1. Full lube oil flush & spectrographic analysis. 2. Ultrasonic bearing fault check. 3. Shaft laser alignment."
                    )
                },
                {
                    "title": "SOP-MRPL-SAF-110: Refinery Hazardous Asset Isolation & Work Permit Rules",
                    "category": "Safety Policy",
                    "filename": "Refinery_Safety_Standard_v4.pdf",
                    "content_summary": (
                        "Section 2.3: Lockout-Tagout (LOTO) requirements for Block 4 Hydrocracker machinery. "
                        "Approval note from Plant Maintenance Manager is mandatory prior to disassembling pressurizing valves or bearing housings."
                    )
                },
                {
                    "title": "SOP-MRPL-PROC-088: Senior Management Capital Expense & Emergency Repair Approval",
                    "category": "Approval Procedure",
                    "filename": "Emergency_Repair_Approval_Workflow.pdf",
                    "content_summary": (
                        "Section 5: Approval Note format for emergency maintenance costing > ₹5,00,000. "
                        "Must include: Asset ID, Inspection Summary, SOP compliance reference, Risk matrix rating, and Recommended Maintenance Action."
                    )
                }
            ]
            for s in sops:
                doc = KnowledgeDocument(
                    title=s["title"],
                    category=s["category"],
                    filename=s["filename"],
                    file_path=f"data/knowledge_base/{s['filename']}",
                    content_summary=s["content_summary"],
                    vector_id=f"vec_{s['filename']}"
                )
                db.add(doc)
            db.commit()

    @staticmethod
    def search_knowledge(db: Session, query: str, limit: int = 3) -> list:
        RAGService.seed_initial_knowledge(db)
        docs = db.query(KnowledgeDocument).all()
        results = []
        query_words = set(query.lower().split())

        for d in docs:
            score = 0.85 # baseline high confidence
            text = (d.title + " " + d.content_summary).lower()
            matches = sum(1 for w in query_words if w in text)
            confidence = min(0.98, 0.75 + (matches * 0.05))

            results.append({
                "id": d.id,
                "title": d.title,
                "category": d.category,
                "filename": d.filename,
                "snippet": d.content_summary,
                "confidence": round(confidence * 100, 1),
                "matched_source": d.filename
            })

        results.sort(key=lambda x: x["confidence"], reverse=True)
        return results[:limit]
