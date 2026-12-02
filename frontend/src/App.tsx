import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar, type NavTab } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Workbench } from './pages/Workbench';
import { Documents } from './pages/Documents';
import { KnowledgeBase } from './pages/KnowledgeBase';
import { AgentTasks } from './pages/AgentTasks';
import { GeneratedFiles } from './pages/GeneratedFiles';
import { AuditLog } from './pages/AuditLog';
import { SecurityMonitor } from './pages/SecurityMonitor';
import { Settings } from './pages/Settings';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} isDemoMode={isDemoMode} />;
      case 'workbench':
        return <Workbench isDemoMode={isDemoMode} />;
      case 'documents':
        return <Documents />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'agent-tasks':
        return <AgentTasks />;
      case 'generated-files':
        return <GeneratedFiles />;
      case 'audit-log':
        return <AuditLog />;
      case 'security-monitor':
        return <SecurityMonitor />;
      case 'settings':
        return <Settings isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} />;
      default:
        return <Dashboard setActiveTab={setActiveTab} isDemoMode={isDemoMode} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col font-sans">
      <Header isDemoMode={isDemoMode} setIsDemoMode={setIsDemoMode} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
