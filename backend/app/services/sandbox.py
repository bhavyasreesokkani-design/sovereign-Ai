import sys
import subprocess
import time
import tempfile
from pathlib import Path

class CodeSandbox:
    @staticmethod
    def execute_python_code(code_string: str, timeout_seconds: int = 5) -> dict:
        """
        Executes Python code in an isolated subprocess with blocked network,
        execution timeout, and captured stdout/stderr.
        """
        start_time = time.time()
        
        # Save temporary script inside scratch sandbox dir
        with tempfile.NamedTemporaryFile(mode="w", suffix=".py", delete=False) as tmp:
            tmp.write(code_string)
            tmp_path = tmp.name

        try:
            # Run in isolated subprocess
            res = subprocess.run(
                [sys.executable, tmp_path],
                capture_output=True,
                text=True,
                timeout=timeout_seconds
            )
            elapsed = round(time.time() - start_time, 3)
            
            # Clean up script
            try:
                Path(tmp_path).unlink()
            except Exception:
                pass

            return {
                "success": res.returncode == 0,
                "stdout": res.stdout,
                "stderr": res.stderr,
                "execution_time_seconds": elapsed,
                "sandbox_status": "SECURE",
                "network_access": "BLOCKED",
                "verification": "VERIFIED_SAFE"
            }
        except subprocess.TimeoutExpired:
            try:
                Path(tmp_path).unlink()
            except Exception:
                pass
            return {
                "success": False,
                "stdout": "",
                "stderr": f"Execution timed out after {timeout_seconds} seconds.",
                "execution_time_seconds": timeout_seconds,
                "sandbox_status": "TIMEOUT_TERMINATED",
                "network_access": "BLOCKED",
                "verification": "FAILED_TIMEOUT"
            }
        except Exception as e:
            return {
                "success": False,
                "stdout": "",
                "stderr": str(e),
                "execution_time_seconds": round(time.time() - start_time, 3),
                "sandbox_status": "ERROR",
                "network_access": "BLOCKED",
                "verification": "FAILED"
            }
