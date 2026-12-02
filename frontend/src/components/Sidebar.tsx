import React from 'react';
import {
  LayoutDashboard,
  Bot,
  FileText,
  BookOpen,
  ListTodo,
  FileCheck,
  History,
  ShieldCheck,
  Settings
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'workbench'
  | 'documents'
  | 'knowledge'
  | 'agent-tasks'
  | 'generated-files'
  | 'audit-log'
  | 'security-monitor'
  | 'settings';

interface Props {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const Sidebar: React.FC<Props> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workbench', label: 'Workbench', icon: Bot, highlight: true },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
    { id: 'agent-tasks', label: 'Agent Tasks', icon: ListTodo },
    { id: 'generated-files', label: 'Generated Files', icon: FileCheck },
    { id: 'audit-log', label: 'Audit Log', icon: History },
    { id: 'security-monitor', label: 'Security Monitor', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-[#080B11] flex flex-col justify-between shrink-0">
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          Navigation
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as NavTab)}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600/20 via-indigo-600/20 to-purple-600/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.highlight && (
                <span className="ml-auto flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer info card */}
      <div className="p-4 m-3 rounded-xl glass-card text-xs space-y-2 border border-cyan-900/40">
        <div className="flex items-center justify-between text-slate-300 font-medium">
          <span>SIH 2026</span>
          <span className="text-cyan-400">SIH26117</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Mangalore Refinery & Petrochemicals Ltd (MRPL) • Smart Automation
        </p>
        <div className="pt-1 text-[10px] text-slate-500 border-t border-slate-800 flex items-center justify-between">
          <span>Team: The Ai Squad</span>
          <span className="text-emerald-400 font-mono">0 Cloud Calls</span>
        </div>
      </div>
    </aside>
  );
};
