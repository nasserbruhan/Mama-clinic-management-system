
import React, { useState } from 'react';
// Added missing 'Users' icon from lucide-react
import { Sparkles, BrainCircuit, ShieldCheck, AlertTriangle, Stethoscope, Search, Users } from 'lucide-react';
import { MOCK_PATIENTS } from '../constants';
import { getPatientInsights } from '../services/geminiService';
import { Patient, AIInsight } from '../types';

const PatientInsights: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetInsight = async (patient: Patient) => {
    setLoading(true);
    setSelectedPatient(patient);
    const data = await getPatientInsights(patient);
    setInsight(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-slate-800">AI Health Insights</h2>
        </div>
        <p className="text-slate-500">Harness the power of Gemini AI to analyze patient history and identify patterns.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar: Patient List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patients..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
            {MOCK_PATIENTS.map((p) => (
              <button
                key={p.id}
                onClick={() => handleGetInsight(p)}
                className={`w-full p-4 text-left hover:bg-blue-50 transition-colors flex flex-col ${selectedPatient?.id === p.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
              >
                <span className="font-bold text-slate-800">{p.name}</span>
                <span className="text-xs text-slate-500">{p.id} • {p.age}yrs • {p.gender}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Sidebar: AI Content */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-600" />
              </div>
              <p className="text-slate-600 font-medium">Gemini is analyzing medical history...</p>
            </div>
          ) : insight && selectedPatient ? (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-200">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{selectedPatient.name}</h3>
                    <p className="text-blue-100">Patient ID: {selectedPatient.id}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 ${
                    insight.riskLevel === 'High' ? 'bg-red-500' : insight.riskLevel === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}>
                    {insight.riskLevel === 'High' ? <AlertTriangle className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                    {insight.riskLevel} Health Risk
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-blue-200">Summary Insight</h4>
                  <p className="text-lg leading-relaxed">{insight.summary}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                      <Stethoscope className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800">Recommendations</h4>
                  </div>
                  <ul className="space-y-4">
                    {insight.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                        <span className="text-slate-600">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <BrainCircuit className="w-10 h-10 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Smart Prediction</h4>
                  <p className="text-slate-500 mb-6">Our algorithms suggest a 85% probability of successful recovery with the current treatment plan.</p>
                  <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors">
                    Detailed Analytics
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
              <div className="bg-slate-50 p-6 rounded-full mb-4">
                <Users className="w-12 h-12 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Select a Patient</h3>
              <p className="text-slate-500 max-w-sm">Choose a patient from the list on the left to generate an AI health insight summary using Excel Technology's Smart Engine.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientInsights;
