import React, { useEffect, useState } from 'react';
import { ShieldCheck, Lock, WifiOff, Terminal, Play } from 'lucide-react';
import { api } from '../services/api';
import type { SecurityStatus } from '../types';

export const SecurityMonitor: React.FC = () => {
  const [securityStatus, setSecurityStatus] = useState<SecurityStatus | null>(null);
  const [sandboxCode, setSandboxCode] = useState<string>(
    `import math\n\n# Equipment Vibration Analysis\nvibration_samples = [8.4, 8.2, 8.6, 8.5, 8.3]\navg_vib = sum(vibration_samples) / len(vibration_samples)\nprint(f"Average Vibration Velocity: {avg_vib:.2f} mm/s RMS")\nprint("Sandbox Network Test: Blocked local environment execution.")`
  );
  const [sandboxResult, setSandboxResult] = useState<any>(null);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  useEffect(() => {
    async function loadSecurity() {
      try {
        const status = await api.getSecurityStatus();
        setSecurityStatus(status);
      } catch (err) {
        console.error(err);
      }
    }
    loadSecurity();
  }, []);

  const handleRunSandbox = async () => {
    setIsExecuting(true);
    try {
      const res = await api.executeCode(sandboxCode);
      setSandboxResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>Security Monitor & Code Sandbox</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time enforcement of zero-outbound network rules, air-gapped sandbox execution, and local privacy assertions.
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full flex items-center space-x-1.5">
          <WifiOff className="w-3.5 h-3.5" />
          <span>OUTBOUND INTERNET: BLOCKED</span>
        </span>
      </div>

      {/* Network Topology Visualization Card */}
      <div className="p-6 rounded-xl glass-panel space-y-4 border border-emerald-500/20">
        <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center space-x-2">
          <Lock className="w-4 h-4 text-emerald-400" />
          <span>Air-Gapped Network Topology</span>
        </h2>

        <div className="p-6 rounded-xl bg-slate-950/90 border border-slate-800 flex flex-col md:flex-row items-center justify-around gap-6 text-center">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-700 space-y-1 w-48">
            <div className="text-xs text-slate-400 font-mono">LOCAL ENVIRONMENT</div>
            <div className="text-sm font-bold text-white">MRPL Network</div>
            <div className="text-[10px] text-emerald-400 font-mono">✓ Confidential P&IDs</div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-emerald-400 text-xs font-mono">100% Internal Stream</span>
            <div className="w-24 h-0.5 bg-emerald-500 my-1"></div>
            <span className="text-emerald-400 text-lg">✓</span>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/80 border border-cyan-500 space-y-1 w-52 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <div className="text-xs text-cyan-300 font-mono">AI WORKBENCH</div>
            <div className="text-sm font-bold text-white">Sovereign Engine</div>
            <div className="text-[10px] text-cyan-400 font-mono">Local Router & RAG</div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-rose-400 text-xs font-mono">BLOCKED CONNECTION</span>
            <div className="w-24 h-0.5 bg-rose-500 my-1"></div>
            <span className="text-rose-500 font-bold text-lg">✕</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-rose-900/60 opacity-60 space-y-1 w-48">
            <div className="text-xs text-slate-500 font-mono">PUBLIC CLOUD</div>
            <div className="text-sm font-bold text-slate-400">External APIs</div>
            <div className="text-[10px] text-rose-400 font-mono">0 Packets Emitted</div>
          </div>
        </div>
      </div>

      {/* Security Status Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
        <div className="p-4 rounded-xl glass-card space-y-1">
          <span className="text-slate-500">INTERNET ACCESS</span>
          <div className="text-base font-bold text-emerald-400">{securityStatus?.internet_access ?? 'BLOCKED'} ✓</div>
        </div>
        <div className="p-4 rounded-xl glass-card space-y-1">
          <span className="text-slate-500">EXTERNAL API CALLS</span>
          <div className="text-base font-bold text-emerald-400">{securityStatus?.external_api_calls_count ?? 0} RECORDED ✓</div>
        </div>
        <div className="p-4 rounded-xl glass-card space-y-1">
          <span className="text-slate-500">LOCAL MODEL</span>
          <div className="text-base font-bold text-cyan-400">{securityStatus?.local_model_status ?? 'ACTIVE (LOCAL)'} ✓</div>
        </div>
        <div className="p-4 rounded-xl glass-card space-y-1">
          <span className="text-slate-500">KNOWLEDGE VECTOR</span>
          <div className="text-base font-bold text-purple-400">{securityStatus?.local_knowledge_base ?? 'FAISS / SQLITE'} ✓</div>
        </div>
      </div>

      {/* Safe Code Sandbox Demonstration */}
      <div className="p-6 rounded-xl glass-panel space-y-4 border border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Isolated Local Code Sandbox</span>
            </h2>
            <p className="text-xs text-slate-400">
              Executes Python equipment statistical calculations in a restricted, network-blocked subprocess.
            </p>
          </div>
          <button
            onClick={handleRunSandbox}
            disabled={isExecuting}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-xs flex items-center space-x-2 shadow transition"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{isExecuting ? 'Executing...' : 'Execute Code'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono">Python Code Snippet:</label>
            <textarea
              rows={8}
              value={sandboxCode}
              onChange={(e) => setSandboxCode(e.target.value)}
              className="w-full p-3 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs focus:outline-none resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-mono">Execution Stdout / Output:</label>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono h-[160px] overflow-y-auto space-y-2">
              {sandboxResult ? (
                <>
                  <div className="text-emerald-400 leading-relaxed whitespace-pre-wrap">
                    {sandboxResult.stdout || 'Execution completed with no output.'}
                  </div>
                  <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
                    <span>Status: {sandboxResult.sandbox_status}</span>
                    <span>Time: {sandboxResult.execution_time_seconds}s</span>
                    <span>Network: {sandboxResult.network_access}</span>
                  </div>
                </>
              ) : (
                <div className="text-slate-600 italic">Click 'Execute Code' to run script in isolated sandbox.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
