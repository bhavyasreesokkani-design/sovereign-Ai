from fastapi import APIRouter
from app.services.sandbox import CodeSandbox

router = APIRouter(prefix="/api/code", tags=["Code Sandbox"])

@router.post("/execute")
def execute_code(payload: dict):
    code = payload.get("code", "print('Sovereign AI Sandbox Test')\nimport math\nprint(f'Vibration RMS: {math.sqrt(8.4**2):.2f}')")
    result = CodeSandbox.execute_python_code(code)
    return result
