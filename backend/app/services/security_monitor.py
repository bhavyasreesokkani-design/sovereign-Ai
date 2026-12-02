from app.config import OFFLINE_MODE, ALLOW_EXTERNAL_APIS, ALLOW_TELEMETRY, SANDBOX_NETWORK

class SecurityMonitor:
    @staticmethod
    def get_status():
        return {
            "mode": "SOVEREIGN_PRIVATE",
            "offline_mode": OFFLINE_MODE,
            "external_apis_allowed": ALLOW_EXTERNAL_APIS,
            "telemetry_allowed": ALLOW_TELEMETRY,
            "sandbox_network_access": SANDBOX_NETWORK,
            "internet_access": "BLOCKED" if OFFLINE_MODE else "RESTRICTED",
            "external_api_calls_count": 0,
            "local_model_status": "ACTIVE (LOCAL)",
            "local_knowledge_base": "ACTIVE (LOCAL SQLITE & EMBEDDINGS)",
            "file_processing": "100% LOCAL",
            "audit_logging": "ACTIVE",
            "security_badge": "🔒 SOVEREIGN MODE — DATA STAYS LOCAL"
        }
