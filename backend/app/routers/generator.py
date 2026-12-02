import os
from pathlib import Path
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.services.document_generator import DocumentGenerator
from app.config import GENERATED_DIR

router = APIRouter(prefix="/api/generate", tags=["Document Generator"])

@router.post("/docx")
def generate_docx(payload: dict):
    title = payload.get("title", "Approval Note - Compressor C-101 Emergency Maintenance")
    asset = payload.get("asset_id", "Compressor C-101")
    findings = payload.get("findings", [])
    sops = payload.get("sop_references", [])

    path = DocumentGenerator.generate_docx_approval_note(
        task_title=title,
        asset_id=asset,
        findings=findings,
        sop_references=sops
    )
    filename = Path(path).name
    return {
        "success": True,
        "filename": filename,
        "download_url": f"/api/generate/download/{filename}",
        "file_path": path
    }

@router.post("/xlsx")
def generate_xlsx(payload: dict):
    path = DocumentGenerator.generate_xlsx_report()
    filename = Path(path).name
    return {
        "success": True,
        "filename": filename,
        "download_url": f"/api/generate/download/{filename}",
        "file_path": path
    }

@router.get("/download/{filename}")
def download_generated_file(filename: str):
    file_path = GENERATED_DIR / filename
    if not file_path.exists():
        # Generate default if missing
        if filename.endswith(".docx"):
            file_path = Path(DocumentGenerator.generate_docx_approval_note("Approval Note", "Compressor C-101", [], []))
        elif filename.endswith(".xlsx"):
            file_path = Path(DocumentGenerator.generate_xlsx_report())
        else:
            raise HTTPException(status_code=404, detail="File not found")

    return FileResponse(
        path=str(file_path),
        filename=filename,
        media_type="application/octet-stream"
    )

@router.get("/files")
def list_generated_files():
    files = []
    for f in GENERATED_DIR.glob("*.*"):
        files.append({
            "filename": f.name,
            "size": f.stat().st_size,
            "created_at": f.stat().st_mtime,
            "download_url": f"/api/generate/download/{f.name}"
        })
    return files
