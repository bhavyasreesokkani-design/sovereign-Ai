import React from 'react';
import { SecurityBadge } from './SecurityBadge';
import { Cpu, Database, Activity, Shield } from 'lucide-react';

interface Props {
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
}

export const Header: React.FC<Props> = ({ isDemoMode, setIsDemoMode }) => {
  return (
    <header className="h-16 border-b border-slate-800 bg-[#0B0F17]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-50">
      {/* App Branding */}
      <div className="flex items-center space-x-4">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 p-[1px] flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <div className="w-full h-full bg-[#0B0F17] rounded-[11px] flex items-center justify-center">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              SOVEREIGN AI
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50 font-mono font-medium">
              ON-PREMISE • PRIVATE • AUDITABLE
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Private Agentic AI Workbench for Confidential Industrial Work — MRPL (SIH26117)
          </p>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center space-x-6">
        {/* Indicators */}
        <div className="hidden md:flex items-center space-x-4 text-xs text-slate-300">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Models:</span>
            <span className="text-emerald-400 font-medium">3 Local</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <Database className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400">RAG KB:</span>
            <span className="text-purple-300 font-medium">24 SOPs</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-400">Health:</span>
            <span className="text-emerald-400 font-medium">Optimal</span>
          </div>
        </div>

        {/* Demo Mode Toggle */}
        <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 rounded-lg p-1">
          <button
            onClick={() => setIsDemoMode(false)}
            className={`px-2.5 py-1 rounded text-xs font-medium transition ${
              !isDemoMode ? 'bg-cyan-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Local Model
          </button>
          <button
            onClick={() => setIsDemoMode(true)}
            className={`px-2.5 py-1 rounded text-xs font-medium transition ${
              isDemoMode ? 'bg-amber-600/80 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Demo Mode
          </button>
        </div>

        <SecurityBadge isOffline={true} />
      </div>
    </header>
  );
};
