import React from 'react';
import { Settings as SettingsIcon, Cpu, Shield } from 'lucide-react';

interface Props {
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
}

export const Settings: React.FC<Props> = ({ isDemoMode, setIsDemoMode }) => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <SettingsIcon className="w-6 h-6 text-slate-400" />
            <span>System Settings & Model Config</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure local open-weight model paths, execution mode, and local database settings.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Model Configurations */}
        <div className="p-6 rounded-xl glass-panel space-y-4 border border-slate-800">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Local Open-Weight Models</span>
          </h2>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">General Reasoning Model Path:</label>
              <input
                type="text"
                defaultValue="llama-3-8b-instruct.gguf"
                className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">Vision Model Path:</label>
              <input
                type="text"
                defaultValue="qwen2-vl-7b-instruct.gguf"
                className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">Coding Model Path:</label>
              <input
                type="text"
                defaultValue="qwen2.5-coder-7b.gguf"
                className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-400 font-mono">Embedding Model Path:</label>
              <input
                type="text"
                defaultValue="all-MiniLM-L6-v2 (Local SentenceTransformer)"
                className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Security & Env Flags */}
        <div className="p-6 rounded-xl glass-panel space-y-4 border border-slate-800">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center space-x-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Environment Security Flags</span>
          </h2>

          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">OFFLINE_MODE</span>
              <span className="text-emerald-400 font-bold">true</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">ALLOW_EXTERNAL_APIS</span>
              <span className="text-emerald-400 font-bold">false</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">ALLOW_TELEMETRY</span>
              <span className="text-emerald-400 font-bold">false</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">SANDBOX_NETWORK</span>
              <span className="text-emerald-400 font-bold">false</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">DATABASE_URL</span>
              <span className="text-cyan-400">sqlite:///./sovereign_ai.db</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
              <span className="text-slate-300">EXECUTION_MODE</span>
              <button
                onClick={() => setIsDemoMode(!isDemoMode)}
                className={`px-2.5 py-1 rounded text-xs font-bold ${
                  isDemoMode ? 'bg-amber-600/80 text-white' : 'bg-cyan-600 text-white'
                }`}
              >
                {isDemoMode ? 'DEMO MODE (SIMULATED)' : 'LOCAL MODEL'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
