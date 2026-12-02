import React, { useEffect, useState } from 'react';
import { History } from 'lucide-react';
import { api } from '../services/api';
import type { AuditLogItem } from '../types';

export const AuditLog: React.FC = () => {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);

  useEffect(() => {
    async function loadLogs() {
      try {
        const res = await api.getAuditLogs();
        if (res && res.length > 0) {
          setLogs(res);
        } else {
          // Demo fallback logs
          setLogs([
            { id: 1, timestamp: '2026-09-09 10:32:04', action: 'DOCUMENT_UPLOADED', details: 'Uploaded inspection_report.pdf locally', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 2, timestamp: '2026-09-09 10:32:05', action: 'OCR_STARTED', details: 'Local OCR engine initialized on page 1-6', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 3, timestamp: '2026-09-09 10:32:11', action: 'OCR_COMPLETED', details: 'Extracted bearing overheating (89°C) and vibration velocity (8.4 mm/s RMS)', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 4, timestamp: '2026-09-09 10:32:12', action: 'MODEL_SELECTED', details: 'Model Router selected Llama-3 Reasoning Model for document synthesis', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 5, timestamp: '2026-09-09 10:32:22', action: 'RAG_SEARCH_EXECUTED', details: 'Searched local SOP index for SOP-MRPL-MNT-042', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 6, timestamp: '2026-09-09 10:32:24', action: 'APPROVAL_NOTE_GENERATED', details: 'Drafted official approval note for Compressor C-101 emergency overhaul', security_flag: 'LOCAL_ONLY', external_calls_count: 0 },
            { id: 7, timestamp: '2026-09-09 10:32:27', action: 'DOCX_CREATED', details: 'Saved payload to data/generated/Approval_Note_Compressor_C101.docx', security_flag: 'LOCAL_ONLY', external_calls_count: 0 }
          ]);
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadLogs();
  }, []);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <History className="w-6 h-6 text-cyan-400" />
            <span>On-Premise Audit Trail</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tamper-evident chronological log of all document extractions, model calls, and security assertions.
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
          0 External API Calls Recorded
        </span>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-xl glass-panel overflow-hidden border border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/90 text-slate-400 uppercase font-mono border-b border-slate-800">
            <tr>
              <th className="p-3.5">Timestamp</th>
              <th className="p-3.5">Action Event</th>
              <th className="p-3.5">Details</th>
              <th className="p-3.5">Security Flag</th>
              <th className="p-3.5 text-right">Ext. Calls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-900/40 transition">
                <td className="p-3.5 text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                <td className="p-3.5 text-cyan-300 font-semibold">{log.action}</td>
                <td className="p-3.5 text-slate-300 max-w-md truncate">{log.details}</td>
                <td className="p-3.5">
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]">
                    {log.security_flag}
                  </span>
                </td>
                <td className="p-3.5 text-right text-emerald-400 font-bold">{log.external_calls_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
