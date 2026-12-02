import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent
DATA_DIR = PROJECT_ROOT / "data"

UPLOADS_DIR = DATA_DIR / "uploads"
KNOWLEDGE_DIR = DATA_DIR / "knowledge_base"
GENERATED_DIR = DATA_DIR / "generated"
AUDIT_DIR = DATA_DIR / "audit"
DEMO_DIR = DATA_DIR / "demo"

for d in [UPLOADS_DIR, KNOWLEDGE_DIR, GENERATED_DIR, AUDIT_DIR, DEMO_DIR]:
    d.mkdir(parents=True, exist_ok=True)

OFFLINE_MODE = os.getenv("OFFLINE_MODE", "true").lower() == "true"
ALLOW_EXTERNAL_APIS = os.getenv("ALLOW_EXTERNAL_APIS", "false").lower() == "true"
ALLOW_TELEMETRY = os.getenv("ALLOW_TELEMETRY", "false").lower() == "true"
SANDBOX_NETWORK = os.getenv("SANDBOX_NETWORK", "false").lower() == "true"

DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{BASE_DIR}/sovereign_ai.db")

MODEL_PROVIDER = os.getenv("MODEL_PROVIDER", "local")
GENERAL_MODEL_PATH = os.getenv("GENERAL_MODEL_PATH", "llama-3-8b-instruct.gguf")
VISION_MODEL_PATH = os.getenv("VISION_MODEL_PATH", "qwen2-vl-7b-instruct.gguf")
CODING_MODEL_PATH = os.getenv("CODING_MODEL_PATH", "qwen2.5-coder-7b.gguf")
EMBEDDING_MODEL_PATH = os.getenv("EMBEDDING_MODEL_PATH", "all-MiniLM-L6-v2")
