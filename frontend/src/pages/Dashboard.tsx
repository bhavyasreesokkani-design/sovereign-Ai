import React from 'react';
import { ShieldCheck, Cpu, Database, ArrowRight, Activity, Zap, CheckCircle } from 'lucide-react';
import type { NavTab } from '../components/Sidebar';

interface Props {
  setActiveTab: (tab: NavTab) => void;
  isDemoMode: boolean;
}

export const Dashboard: React.FC<Props> = ({ setActiveTab, isDemoMode }) => {
  const cards = [
    {
      title: 'Confidential Data',
      badge: '100% Local',
      desc: 'Documents processed inside the organization',
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
      value: '0 External Packets'
    },
    {
      title: 'AI Models',
      badge: '3 Local Models',
      desc: 'General • Vision • Coding',
      icon: Cpu,
      color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400',
      value: 'Offline Router Active'
    },
    {
      title: 'Knowledge Base',
      badge: '24 Documents',
      desc: 'SOPs • Manuals • Policies • Reports',
      icon: Database,
      color: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30 text-purple-400',
      value: 'FAISS / SQLite RAG'
    },
    {
      title: 'Security',
      badge: 'Protected',
      desc: 'No external API connection',
      icon: CheckCircle,
      color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-400',
      value: '0 Cloud Dependencies'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-6 rounded-2xl glass-panel relative overflow-hidden border border-cyan-500/20">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-mono">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>CONFIDENTIAL INDUSTRIAL WORKBENCH{isDemoMode ? ' • DEMO MODE' : ''}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Sovereign On-Premise AI Workbench
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Process confidential P&IDs, inspection reports, financial documents, and vendor data on-premise without exposing sensitive operational data to external cloud APIs.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('workbench')}
            className="self-start md:self-auto px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-medium text-sm flex items-center space-x-2 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <span>Launch AI Workbench</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className={`p-5 rounded-xl bg-gradient-to-br ${c.color} border backdrop-blur-md space-y-3`}>
              <div className="flex items-center justify-between">
                <Icon className="w-6 h-6" />
                <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-slate-700">
                  {c.badge}
                </span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{c.title}</h3>
                <p className="text-xs text-slate-300 mt-1">{c.desc}</p>
              </div>
              <div className="pt-2 text-[11px] font-mono text-slate-400 border-t border-slate-800/60">
                {c.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Model Auto-Selection Preview Section */}
      <div className="p-6 rounded-xl glass-panel space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>Intelligent Local Model Router</span>
            </h2>
            <p className="text-xs text-slate-400">
              Automatic task categorization & zero-cloud local routing
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400 px-3 py-1 bg-cyan-950/60 border border-cyan-800 rounded-lg">
            Active Routing Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg glass-card border-l-4 border-l-cyan-500 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-cyan-400">
              <span>TASK 1</span>
              <span>General Reasoning</span>
            </div>
            <h4 className="text-sm font-semibold text-white">Summarize Inspection Report</h4>
            <p className="text-xs text-slate-400">
              Selected: <strong className="text-slate-200">Llama-3 / Qwen-2.5 8B</strong>
            </p>
            <div className="text-[11px] text-slate-400 bg-slate-900/80 p-2 rounded border border-slate-800">
              Reason: Document contains complex SOP compliance rules & text analysis.
            </div>
          </div>

          <div className="p-4 rounded-lg glass-card border-l-4 border-l-purple-500 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-purple-400">
              <span>TASK 2</span>
              <span>Vision Model</span>
            </div>
            <h4 className="text-sm font-semibold text-white">Understand Scanned Drawing</h4>
            <p className="text-xs text-slate-400">
              Selected: <strong className="text-slate-200">Qwen2-VL / LLaVA Vision</strong>
            </p>
            <div className="text-[11px] text-slate-400 bg-slate-900/80 p-2 rounded border border-slate-800">
              Reason: Document contains scanned pages, P&IDs, and visual engineering tables.
            </div>
          </div>

          <div className="p-4 rounded-lg glass-card border-l-4 border-l-emerald-500 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-emerald-400">
              <span>TASK 3</span>
              <span>Coding Model</span>
            </div>
            <h4 className="text-sm font-semibold text-white">Python Equipment Stats</h4>
            <p className="text-xs text-slate-400">
              Selected: <strong className="text-slate-200">Qwen2.5-Coder 7B</strong>
            </p>
            <div className="text-[11px] text-slate-400 bg-slate-900/80 p-2 rounded border border-slate-800">
              Reason: Task involves isolated statistical code execution in sandbox.
            </div>
          </div>
        </div>
      </div>

      {/* Demo Workflow Walkthrough Quickstart */}
      <div className="p-6 rounded-xl glass-panel space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <Activity className="w-5 h-5 text-emerald-400" />
          <span>SIH Judge Demo Workflow Pipeline (2-3 Minute Walkthrough)</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center text-xs font-medium">
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-mono">STEP 1</span>
            <div className="text-white font-semibold">Upload PDF</div>
            <div className="text-[10px] text-slate-500">Inspection Report</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-mono">STEP 2</span>
            <div className="text-white font-semibold">Local OCR</div>
            <div className="text-[10px] text-slate-500">Extract Findings</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-mono">STEP 3</span>
            <div className="text-white font-semibold">RAG SOP Match</div>
            <div className="text-[10px] text-slate-500">Search Local KB</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-mono">STEP 4</span>
            <div className="text-white font-semibold">Generate DOCX</div>
            <div className="text-[10px] text-slate-500">Approval Note</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1 border-emerald-500/40 bg-emerald-950/30">
            <span className="text-emerald-400 font-mono">STEP 5</span>
            <div className="text-white font-semibold">0 Cloud Calls</div>
            <div className="text-[10px] text-emerald-400">Security Audit</div>
          </div>
        </div>
      </div>
    </div>
  );
};
