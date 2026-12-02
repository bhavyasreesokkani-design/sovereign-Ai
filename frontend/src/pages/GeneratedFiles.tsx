import React, { useEffect, useState } from 'react';
import { FileCheck, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { api } from '../services/api';

export const GeneratedFiles: React.FC = () => {
  const [files, setFiles] = useState<any[]>([]);

  const loadFiles = async () => {
    try {
      const res = await api.getGeneratedFiles();
      setFiles(res);
    } catch (err) {
      console.error(err);
      setFiles([
        { filename: 'Approval_Note_Compressor_C101.docx', size: 34500, download_url: '/api/generate/download/Approval_Note_Compressor_C101.docx' },
        { filename: 'Equipment_Statistics_MRPL.xlsx', size: 18200, download_url: '/api/generate/download/Equipment_Statistics_MRPL.xlsx' }
      ]);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleGenerateXlsx = async () => {
    await api.generateXlsx();
    loadFiles();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <FileCheck className="w-6 h-6 text-emerald-400" />
            <span>Generated Business Deliverables</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Local output documents (DOCX, XLSX, PPTX) compiled on-premise without external cloud APIs.
          </p>
        </div>
        <button
          onClick={handleGenerateXlsx}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs flex items-center space-x-2 border border-slate-700"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <span>Generate XLSX Statistics</span>
        </button>
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {files.map((f, i) => {
          const isDocx = f.filename.endsWith('.docx');
          return (
            <div key={i} className="p-5 rounded-xl glass-panel border border-slate-800 space-y-4 flex items-center justify-between">
              <div className="flex items-center space-x-3.5 truncate">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isDocx ? 'bg-blue-950 text-blue-400 border border-blue-800' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                }`}>
                  {isDocx ? <FileText className="w-5 h-5" /> : <FileSpreadsheet className="w-5 h-5" />}
                </div>
                <div className="truncate">
                  <h3 className="text-sm font-bold text-white truncate">{f.filename}</h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Size: {(f.size / 1024).toFixed(1)} KB • Local File
                  </p>
                </div>
              </div>

              <a
                href={f.download_url}
                download
                className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs flex items-center space-x-1.5 shadow shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};
