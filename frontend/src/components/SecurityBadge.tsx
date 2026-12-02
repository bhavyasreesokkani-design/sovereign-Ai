import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface Props {
  isOffline?: boolean;
}

export const SecurityBadge: React.FC<Props> = ({ isOffline = true }) => {
  return (
    <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-[0_0_12px_rgba(16,185,129,0.15)]">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <ShieldCheck className="w-3.5 h-3.5" />
      <span>{isOffline ? 'LOCAL / OFFLINE' : 'SECURE PRIVATE'}</span>
    </div>
  );
};
