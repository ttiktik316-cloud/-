
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Teachers from './components/Teachers';
import SmartSchedule from './components/SmartSchedule';
import Settings from './components/Settings';
import AIAssistant from './components/AIAssistant';
import Finance from './components/Finance';
import DigitalLibrary from './components/DigitalLibrary';
import Transport from './components/Transport';
import { ViewState } from './types';
import { Menu, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'STUDENTS':
        return <Students />;
      case 'TEACHERS':
        return <Teachers />;
      case 'SCHEDULE':
        return <SmartSchedule />;
      case 'AI_ASSISTANT':
        return <AIAssistant />;
      case 'FINANCE':
        return <Finance />;
      case 'LIBRARY':
        return <DigitalLibrary />;
      case 'TRANSPORT':
        return <Transport />;
      case 'SETTINGS':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans" dir="rtl">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative w-full transition-all duration-300">
        {/* Header */}
        <header className="bg-white h-16 border-b border-gray-100 flex items-center justify-between px-6 z-10 shrink-0 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileOpen(true)}
              className="md:hidden text-gray-500 hover:text-primary transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="font-bold text-lg text-gray-800 hidden sm:block">
               مرحباً، المدير العام 👋
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-primary hover:bg-slate-50 rounded-full transition">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-9 w-9 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-lg transition border-2 border-white">
              A
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-4 md:p-8 scroll-smooth bg-slate-50/50">
          <div className="max-w-7xl mx-auto pb-10">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
