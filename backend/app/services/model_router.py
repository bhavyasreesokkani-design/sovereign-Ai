class ModelRouter:
    @staticmethod
    def select_model(task_description: str, document_type: str = "pdf") -> dict:
        desc = task_description.lower()
        doc_type = str(document_type).lower()

        if any(k in desc for k in ["code", "python", "calculate", "math", "script", "pandas"]):
            return {
                "selected_model": "Coding Model (Qwen2.5-Coder / CodeLlama)",
                "model_type": "coding",
                "reasoning": "Task involves code generation, data manipulation, or isolated calculation execution.",
                "local_path": "qwen2.5-coder-7b.gguf",
                "capabilities": ["Python execution", "Data analysis", "Script generation"]
            }
        elif any(k in desc for k in ["scanned", "image", "drawing", "p&id", "diagram", "ocr", "photo"]) or doc_type in ["png", "jpg", "jpeg", "image"]:
            return {
                "selected_model": "Vision + General Model (Qwen2-VL / LLaVA)",
                "model_type": "vision",
                "reasoning": "Task requires visual reasoning over scanned pages, engineering drawings, or image attachments.",
                "local_path": "qwen2-vl-7b-instruct.gguf",
                "capabilities": ["Visual OCR", "Diagram understanding", "Multimodal alignment"]
            }
        else:
            return {
                "selected_model": "General Reasoning Model (Llama-3 / Qwen-2.5)",
                "model_type": "general",
                "reasoning": "Task requires deep semantic understanding, SOP document synthesis, risk analysis, and structured report drafting.",
                "local_path": "llama-3-8b-instruct.gguf",
                "capabilities": ["Industrial document synthesis", "SOP compliance check", "Executive drafting"]
            }
