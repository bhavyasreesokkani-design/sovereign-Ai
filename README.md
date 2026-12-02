# Sovereign On-Premise Agentic AI Workbench (SIH26117)

**Private Agentic AI Workbench using Open-Weight Multimodal LLMs for Confidential Industrial Work**

* **Organization**: Mangalore Refinery and Petrochemicals Limited (MRPL)
* **Problem Statement ID**: SIH26117
* **Theme**: Smart Automation
* **Team**: The Ai Squad

---

## 🛡️ Key Features

- **100% On-Premise & Offline**: 0 cloud API dependencies. All P&IDs, inspection reports, and SOPs remain on local hardware.
- **Intelligent Model Router**: Dynamically selects between local General Reasoning, Vision Multimodal, and Coding models.
- **Multi-Step Agent Planner**: Executes document extraction, OCR, RAG SOP matching, risk analysis, DOCX generation, and 5-point verification.
- **Local RAG Knowledge Base**: Indexes MRPL SOPs using local TF-IDF & vector embeddings.
- **Isolated Code Sandbox**: Safely executes statistical calculations in a restricted Python subprocess with blocked network access.
- **Auditable Deliverables**: Automatically compiles official DOCX Maintenance Approval Notes with header tables and SOP citations.
- **Real-Time Security & Audit Trail**: Live network topology monitor ensuring zero outbound packets and detailed chronological event logging.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts
- **Backend**: Python 3.10+, FastAPI, Uvicorn, SQLite, SQLAlchemy, python-docx, openpyxl, pypdf
- **Security**: Zero-outbound network blocker, isolated subprocess code sandbox, local SQLite persistence

---

## 🚀 How to Run locally

### 1. Start Backend Server

```bash
cd backend
pip install -r requirements.txt
python run_backend.py
```

Backend will run at `http://127.0.0.1:8000`. API docs available at `http://127.0.0.1:8000/docs`.

### 2. Start Frontend Server

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at `http://localhost:5173`.

---

## 🎬 2-Minute SIH Judge Walkthrough

1. Open **Dashboard**: Verify the green `🔒 LOCAL / OFFLINE` security badge.
2. Open **Workbench**:
   - Select `Compressor C-101 Inspection Report (PDF)`.
   - Click **Run Agent Workflows**.
   - Watch the live 10-step progress execution log.
   - Inspect extracted findings (89°C bearing temp, 8.4 mm/s RMS vibration velocity).
   - View local SOP match (`SOP-MRPL-MNT-042`).
   - Click **Download DOCX** to inspect the generated official Approval Note.
3. Open **Security Monitor**: Inspect the air-gapped topology diagram (0 external API calls) and run a Python calculation in the isolated sandbox.
4. Open **Audit Log**: Review recorded chronological events.
