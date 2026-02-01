
import React, { useState } from 'react';
import { Patient, MedicalRecord } from '../types';
import { Users, Plus, X, Search, MoreHorizontal, UserPlus, ChevronDown, ChevronRight, FileText, Calendar, User, ClipboardList } from 'lucide-react';

interface PatientsViewProps {
  patients: Patient[];
  onAddPatient: (patient: Patient) => void;
}

const PatientsView: React.FC<PatientsViewProps> = ({ patients, onAddPatient }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedPatientId, setExpandedPatientId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Female',
    email: '',
    phone: '',
  });

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (id: string) => {
    setExpandedPatientId(expandedPatientId === id ? null : id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: `P00${patients.length + 1}`,
      name: formData.name,
      age: parseInt(formData.age),
      gender: formData.gender,
      email: formData.email,
      phone: formData.phone,
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'Active',
      history: [],
    };
    onAddPatient(newPatient);
    setIsModalOpen(false);
    setFormData({ name: '', age: '', gender: 'Female', email: '', phone: '' });
  };

  const HistoryItem: React.FC<{ record: MedicalRecord }> = ({ record }) => (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-blue-200 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className="bg-blue-50 p-1.5 rounded-lg">
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-sm font-bold text-slate-800">{record.date}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <User className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{record.doctor}</span>
        </div>
      </div>
      <div className="space-y-2">
        <div>
          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Diagnosis</h5>
          <p className="text-sm text-slate-700 font-semibold">{record.diagnosis}</p>
        </div>
        {record.notes && (
          <div>
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Notes</h5>
            <p className="text-sm text-slate-500 line-clamp-2">{record.notes}</p>
          </div>
        )}
        {record.prescription && (
          <div className="pt-2 border-t border-slate-50">
            <div className="flex items-center gap-1.5 text-blue-600">
              <ClipboardList className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-tighter">Prescription</span>
            </div>
            <p className="text-xs text-blue-700 mt-1 italic">{record.prescription}</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Patient Directory</h2>
          <p className="text-slate-500">Manage and view all patient medical records and registration data.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <UserPlus className="w-5 h-5" />
          Add New Patient
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-2">
             <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200">Filters</button>
             <button className="px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200">Sort By</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="w-10 px-4"></th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Age/Gender</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Visit</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((p) => (
                <React.Fragment key={p.id}>
                  <tr 
                    onClick={() => toggleExpand(p.id)}
                    className={`hover:bg-slate-50 transition-colors group cursor-pointer ${expandedPatientId === p.id ? 'bg-blue-50/30' : ''}`}
                  >
                    <td className="px-4 py-4">
                      {expandedPatientId === p.id ? <ChevronDown className="w-4 h-4 text-blue-600" /> : <ChevronRight className="w-4 h-4 text-slate-300" />}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                          {p.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-800">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{p.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm text-slate-700">{p.email}</span>
                        <span className="text-xs text-slate-400">{p.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{p.age}y • {p.gender}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{p.lastVisit}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        p.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-slate-600" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                  {expandedPatientId === p.id && (
                    <tr className="bg-slate-50/50">
                      <td colSpan={8} className="px-10 py-6 border-b border-slate-200">
                        <div className="animate-in slide-in-from-top-2 duration-200">
                          <div className="flex items-center gap-2 mb-4">
                            <FileText className="w-5 h-5 text-slate-400" />
                            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Medical History</h4>
                          </div>
                          {p.history && p.history.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {p.history.map((record, index) => (
                                <HistoryItem key={index} record={record} />
                              ))}
                            </div>
                          ) : (
                            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 flex flex-col items-center justify-center text-center">
                              <ClipboardList className="w-8 h-8 text-slate-300 mb-2" />
                              <p className="text-slate-500 text-sm italic">No medical history records found for this patient.</p>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Patient Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-xl">
                  <UserPlus className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">New Patient Record</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 bg-white rounded-full shadow-sm">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Age</label>
                  <input 
                    required
                    type="number" 
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Years"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Gender</label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Non-binary</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="+1 234 567 8900"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 px-4 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
                >
                  Save Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientsView;
