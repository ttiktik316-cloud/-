
import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarDays, 
  Wallet, 
  Bot, 
  Bus,
  Library,
  Settings,
  LogOut,
  Menu
} from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: 'DASHBOARD', label: 'لوحة القيادة', icon: LayoutDashboard },
    { id: 'STUDENTS', label: 'الطلاب', icon: Users },
    { id: 'TEACHERS', label: 'المعلـمين', icon: GraduationCap },
    { id: 'SCHEDULE', label: 'الجدول الذكي', icon: CalendarDays },
    { id: 'FINANCE', label: 'المالية', icon: Wallet },
    { id: 'AI_ASSISTANT', label: 'مساعد AI', icon: Bot },
  ];

  const secondaryItems = [
    { label: 'المكتبة الرقمية', icon: Library, id: 'LIBRARY' },
    { label: 'المواصلات', icon: Bus, id: 'TRANSPORT' },
    { label: 'الإعدادات', icon: Settings, id: 'SETTINGS' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:static inset-y-0 right-0 z-30
        w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'}
        md:translate-x-0 flex flex-col h-full border-l border-gray-100
      `}>
        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              م
            </div>
            <div>
              <h1 className="font-bold text-lg text-secondary">مدرستي</h1>
              <p className="text-xs text-gray-500">نظام الإدارة الذكي</p>
            </div>
          </div>
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden text-gray-500 hover:text-red-500"
          >
            <LogOut size={20} className="rotate-180"/>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id as ViewState);
                  setIsMobileOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'text-gray-600 hover:bg-slate-50 hover:text-primary'}
                `}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}

          <div className="my-4 border-t border-gray-100 mx-4"></div>
          <p className="px-4 text-xs font-semibold text-gray-400 mb-2">أخرى</p>

          {secondaryItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={idx}
                onClick={() => {
                    if (item.id === 'SETTINGS') {
                        setView(item.id as ViewState);
                    }
                    setIsMobileOpen(false);
                }}
                className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
                    ${isActive 
                        ? 'bg-slate-100 text-primary font-bold' 
                        : 'text-gray-500 hover:bg-slate-50 hover:text-gray-800'}
                `}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
