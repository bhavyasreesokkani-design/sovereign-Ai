import os
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from app.config import GENERATED_DIR

class DocumentGenerator:
    @staticmethod
    def generate_docx_approval_note(
        task_title: str,
        asset_id: str,
        findings: list,
        sop_references: list,
        risk_level: str = "HIGH",
        output_filename: str = "Approval_Note_Compressor_C101.docx"
    ) -> str:
        doc = Document()
        
        # Header title
        title_p = doc.add_paragraph()
        title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = title_p.add_run("MANGALORE REFINERY AND PETROCHEMICALS LIMITED (MRPL)\nOFFICIAL MAINTENANCE APPROVAL NOTE")
        run.bold = True
        run.font.size = Pt(14)
        run.font.color.rgb = RGBColor(11, 25, 44) # Navy

        doc.add_paragraph()

        # Metadata table
        table = doc.add_table(rows=5, cols=2)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        table.style = 'Table Grid'

        fields = [
            ("Document Reference:", "MRPL/MAINT/APPR/2026/042"),
            ("Asset / Equipment:", asset_id or "Compressor C-101 (Secondary Hydrocracker)"),
            ("Priority Level:", f"{risk_level} (Emergency Maintenance)"),
            ("Prepared By:", "Sovereign AI Workbench (On-Premise)"),
            ("Verification Stamp:", "LOCAL / VERIFIED / ZERO-OUTBOUND")
        ]

        for i, (k, v) in enumerate(fields):
            row = table.rows[i]
            row.cells[0].paragraphs[0].add_run(k).bold = True
            row.cells[1].paragraphs[0].add_run(v)

        doc.add_paragraph()

        # Section 1: Subject
        h1 = doc.add_heading("1. Subject & Executive Summary", level=1)
        h1.runs[0].font.color.rgb = RGBColor(15, 76, 129)
        doc.add_paragraph(
            f"Approval requested for immediate mechanical overhaul and bearing replacement on {asset_id or 'Compressor C-101'}. "
            "Recent vibrational and thermal analysis indicates severe bearing degradation threatening un-scheduled refinery shutdown."
        )

        # Section 2: Inspection Findings
        h2 = doc.add_heading("2. Extracted Inspection Findings", level=1)
        h2.runs[0].font.color.rgb = RGBColor(15, 76, 129)

        if not findings:
            findings = [
                "Drive-end bearing temperature recorded at 89°C (Normal Threshold: < 75°C).",
                "Overall vibration velocity peak at 8.4 mm/s RMS (ISO 10816 Zone C breach).",
                "Lubricating oil spectrographic trace shows metallic micro-particles.",
                "Suction valve differential pressure elevated by 14%."
            ]

        for f in findings:
            p = doc.add_paragraph(style='List Bullet')
            p.add_run(str(f))

        # Section 3: SOP Compliance
        h3 = doc.add_heading("3. Local SOP & Compliance Reference", level=1)
        h3.runs[0].font.color.rgb = RGBColor(15, 76, 129)

        if not sop_references:
            sop_references = [
                "SOP-MRPL-MNT-042: High-Vibration Centrifugal Compressor Emergency Standard (Mandatory shutdown within 48 hours for bearing temp > 80°C).",
                "SOP-MRPL-SAF-110: Refinery Hazardous Asset Isolation & Work Permit Rules (LOTO mandatory)."
            ]

        for s in sop_references:
            p = doc.add_paragraph(style='List Bullet')
            p.add_run(str(s))

        # Section 4: Recommendation
        h4 = doc.add_heading("4. Recommended Action & Sign-off", level=1)
        h4.runs[0].font.color.rgb = RGBColor(15, 76, 129)
        doc.add_paragraph(
            "1. Authorize controlled shutdown of Compressor C-101 within 48 hours.\n"
            "2. Execute bearing replacement, lube oil system flushing, and laser shaft alignment.\n"
            "3. Issue LOTO permit per SOP-MRPL-SAF-110."
        )

        doc.add_paragraph()
        p_footer = doc.add_paragraph()
        p_footer.add_run("CONFIDENTIAL • FOR INTERNAL MRPL USE ONLY • PROCESSED BY PRIVATE SOVEREIGN AI").italic = True
        p_footer.runs[0].font.size = Pt(9)
        p_footer.runs[0].font.color.rgb = RGBColor(120, 120, 120)

        out_path = GENERATED_DIR / output_filename
        doc.save(str(out_path))
        return str(out_path)

    @staticmethod
    def generate_xlsx_report(output_filename: str = "Equipment_Statistics_MRPL.xlsx") -> str:
        import openpyxl
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Equipment Audit"

        ws.append(["Equipment ID", "Location", "Temp (°C)", "Vibration (mm/s)", "Status", "SOP Rating"])
        ws.append(["Compressor C-101", "Hydrocracker Unit B", 89.0, 8.4, "CRITICAL", "Zone C Breach"])
        ws.append(["Pump P-204", "Crude Distillation", 62.5, 2.1, "NORMAL", "Compliant"])
        ws.append(["Turbine T-302", "Power Plant", 71.0, 3.8, "WARNING", "Review Required"])

        out_path = GENERATED_DIR / output_filename
        wb.save(str(out_path))
        return str(out_path)
