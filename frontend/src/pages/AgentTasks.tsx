import React, { useEffect, useState } from 'react';
import { ListTodo, Cpu, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import type { AgentTask } from '../types';

export const AgentTasks: React.FC = () => {
  const [tasks, setTasks] = useState<AgentTask[]>([]);

  useEffect(() => {
    async function loadTasks() {
      try {
        const res = await api.getTasks();
        setTasks(res);
      } catch (err) {
        console.error(err);
      }
    }
    loadTasks();
  }, []);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <ListTodo className="w-6 h-6 text-cyan-400" />
            <span>Agent Tasks & Multi-Step Planner</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Historical trace of agent task breakdown, model routing decisions, and execution step verification.
          </p>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-3 py-1 rounded-full">
          Autonomous Agent Execution Engine
        </span>
      </div>

      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="p-8 text-center text-slate-500 glass-panel rounded-xl">
            No agent tasks executed yet. Run a task in the Workbench!
          </div>
        ) : (
          tasks.map((t) => (
            <div key={t.id} className="p-5 rounded-xl glass-panel space-y-4 border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                      TASK #{t.id}
                    </span>
                    <h2 className="text-base font-bold text-white">{t.task_description}</h2>
                  </div>
                  <div className="text-xs text-slate-400">
                    Output Deliverable: <strong className="text-slate-200">{t.output_type}</strong>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {t.status}
                  </span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
                    Verification: {t.verification_status || 'VERIFIED'}
                  </span>
                </div>
              </div>

              {/* Model Routing Info */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                <div className="text-cyan-400 font-semibold flex items-center space-x-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Selected Model: {t.selected_model}</span>
                </div>
                <p className="text-slate-400">{t.model_reasoning}</p>
              </div>

              {/* Steps List */}
              {t.plan_steps && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Planned Execution Steps
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {t.plan_steps.map((step, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-slate-200 font-medium">{step.action}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">{step.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
