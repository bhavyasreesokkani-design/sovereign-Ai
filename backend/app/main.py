from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import health, security, documents, agent, knowledge, generator, sandbox, audit
from app.services.rag_service import RAGService
from app.database import SessionLocal

# Create database tables
Base.metadata.create_all(bind=engine)

# Seed initial knowledge base entries
db = SessionLocal()
try:
    RAGService.seed_initial_knowledge(db)
finally:
    db.close()

app = FastAPI(
    title="SOVEREIGN AI WORKBENCH API",
    description="Private Local-First Agentic AI Workbench for Mangalore Refinery and Petrochemicals Limited (MRPL) - SIH26117",
    version="1.0.0"
)

# CORS middleware for local frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(security.router)
app.include_router(documents.router)
app.include_router(agent.router)
app.include_router(knowledge.router)
app.include_router(generator.router)
app.include_router(sandbox.router)
app.include_router(audit.router)

@app.get("/")
def root():
    return {
        "app": "SOVEREIGN AI",
        "subtitle": "Private Agentic AI Workbench for Confidential Industrial Work",
        "organization": "Mangalore Refinery and Petrochemicals Limited (MRPL)",
        "security_badge": "🔒 SOVEREIGN MODE — DATA STAYS LOCAL",
        "docs_url": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
