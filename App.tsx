
import React, { useState } from 'react';
import { AppView, Patient } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientInsights from './components/PatientInsights';
import PatientsView from './components/PatientsView';
import { MOCK_PATIENTS } from './constants';
import { 
  Bell, 
  Search, 
  ChevronDown, 
  CalendarDays, 
  CreditCard, 
  BarChart3 
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);

  const handleAddPatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev]);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.AI_INSIGHTS:
        return <PatientInsights />;
      case AppView.PATIENTS:
        return <PatientsView patients={patients} onAddPatient={handleAddPatient} />;
      case AppView.APPOINTMENTS:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-4">
             <div className="p-6 bg-blue-50 rounded-full">
               <CalendarDays className="w-12 h-12 text-blue-600" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">Appointment Management</h2>
             <p className="text-slate-500 max-w-md">Schedule, reschedule, and track patient consultations with our advanced calendar system.</p>
          </div>
        );
      case AppView.BILLING:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-4">
             <div className="p-6 bg-emerald-50 rounded-full">
               <CreditCard className="w-12 h-12 text-emerald-600" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">Billing & Invoicing</h2>
             <p className="text-slate-500 max-w-md">Automated invoice generation, insurance processing, and payment tracking.</p>
          </div>
        );
      case AppView.REPORTS:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-4">
             <div className="p-6 bg-amber-50 rounded-full">
               <BarChart3 className="w-12 h-12 text-amber-600" />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">Clinical Reporting</h2>
             <p className="text-slate-500 max-w-md">Comprehensive operational and financial analytics for your clinic's performance.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search appointments, patients, or records..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-200"></div>

            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">Dr. Excel Admin</p>
                <p className="text-xs text-slate-500 font-medium">Head Physician</p>
              </div>
              <img 
                src="https://picsum.photos/seed/doctor/100/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-xl border-2 border-white ring-2 ring-slate-100"
              />
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        {/* View Container */}
        <div className="p-8 flex-1 overflow-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
