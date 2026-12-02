import React, { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { api } from '../services/api';
import type { DocumentRecord } from '../types';

export const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord | null>(null);

  useEffect(() => {
    async function loadDocs() {
      try {
        const docs = await api.getDocuments();
        if (docs && docs.length > 0) {
          setDocuments(docs);
          setSelectedDoc(docs[0]);
        } else {
          // Default demo documents fallback
          const demoDocs: DocumentRecord[] = [
            {
              id: 1,
              filename: 'Compressor_C101_Inspection_Report.pdf',
              file_path: 'data/uploads/Compressor_C101_Inspection_Report.pdf',
              file_type: 'PDF',
              file_size: 245120,
              page_count: 6,
              status: 'Extracted & Parsed',
              is_confidential: true,
              extracted_text: 'CONFIDENTIAL INSPECTION REPORT - MRPL REFINERY Block 4 Hydrocracker unit...',
              metadata_json: {
                equipment: 'Compressor C-101',
                department: 'Mechanical Inspection',
                inspection_type: 'Vibrational & Thermal Audit',
                severity: 'HIGH',
                bearing_temp: '89°C',
                vibration_peak: '8.4 mm/s RMS'
              },
              created_at: '2026-09-09 10:32:04'
            },
            {
              id: 2,
              filename: 'PND_Refinery_Block4_Hydraulics.pdf',
              file_path: 'data/uploads/PND_Refinery_Block4_Hydraulics.pdf',
              file_type: 'PDF (P&ID)',
              file_size: 1840000,
              page_count: 14,
              status: 'OCR Completed',
              is_confidential: true,
              extracted_text: 'Piping & Instrumentation Diagram - Secondary Hydrocracker Isolation Valves...',
              metadata_json: {
                equipment: 'Valve V-402 / Piping B4',
                department: 'Process Engineering',
                inspection_type: 'P&ID Diagram Audit',
                severity: 'MEDIUM'
              },
              created_at: '2026-09-09 09:15:20'
            }
          ];
          setDocuments(demoDocs);
          setSelectedDoc(demoDocs[0]);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadDocs();
  }, []);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <FileText className="w-6 h-6 text-cyan-400" />
            <span>Confidential Document Vault</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Local storage repository for confidential refinery reports, P&IDs, and inspection logs.
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
          🔒 100% Local Encrypted Storage
        </span>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document List (Left 5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Uploaded Confidential Files ({documents.length})
          </h2>

          <div className="space-y-2">
            {documents.map((doc) => {
              const isSelected = selectedDoc?.id === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-950/60 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                      : 'glass-card border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white truncate max-w-[200px]">
                          {doc.filename}
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          {doc.page_count} Pages • {(doc.file_size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                      CONFIDENTIAL
                    </span>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Status: {doc.status}</span>
                    <span>{doc.created_at}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Document Metadata Inspector (Right 7 Cols) */}
        <div className="lg:col-span-7">
          {selectedDoc ? (
            <div className="p-6 rounded-xl glass-panel space-y-5 border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    DOCUMENT INSPECTOR
                  </span>
                  <h2 className="text-lg font-bold text-white mt-1">{selectedDoc.filename}</h2>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
                  Status: {selectedDoc.status}
                </span>
              </div>

              {/* Extracted Metadata Card */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Extracted Metadata & Anomaly Properties
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-500 font-mono">EQUIPMENT ASSET</span>
                    <div className="font-semibold text-white">
                      {selectedDoc.metadata_json?.equipment || 'Compressor C-101'}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-500 font-mono">INSPECTION TYPE</span>
                    <div className="font-semibold text-white">
                      {selectedDoc.metadata_json?.inspection_type || 'Vibrational & Thermal Audit'}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-500 font-mono">BEARING TEMP</span>
                    <div className="font-semibold text-amber-400">
                      {selectedDoc.metadata_json?.bearing_temp || '89°C (Elevated)'}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                    <span className="text-slate-500 font-mono">VIBRATION VELOCITY</span>
                    <div className="font-semibold text-amber-400">
                      {selectedDoc.metadata_json?.vibration_peak || '8.4 mm/s RMS (Zone C)'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Extracted Text Content Box */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Local OCR Extracted Text Segment
                </h3>
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 leading-relaxed max-h-60 overflow-y-auto">
                  {selectedDoc.extracted_text || 'No text extracted.'}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 glass-panel rounded-xl">
              Select a document to inspect details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
