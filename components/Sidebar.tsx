
import React from 'react';
import { AppView } from '../types';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  CreditCard, 
  BarChart3, 
  Sparkles,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppView.APPOINTMENTS, label: 'Appointments', icon: CalendarDays },
    { id: AppView.PATIENTS, label: 'Patients', icon: Users },
    { id: AppView.BILLING, label: 'Billing', icon: CreditCard },
    { id: AppView.REPORTS, label: 'Reports', icon: BarChart3 },
    { id: AppView.AI_INSIGHTS, label: 'AI Health Insights', icon: Sparkles },
  ];

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Stethoscope className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800 leading-tight">Mama</h1>
          <p className="text-xs text-blue-600 font-semibold tracking-wider uppercase">Healthcare</p>
        </div>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Powered by</p>
          <p className="text-sm font-bold text-slate-800">Excel Technology</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
