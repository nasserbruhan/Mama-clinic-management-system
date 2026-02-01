
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  APPOINTMENTS = 'APPOINTMENTS',
  PATIENTS = 'PATIENTS',
  BILLING = 'BILLING',
  REPORTS = 'REPORTS',
  AI_INSIGHTS = 'AI_INSIGHTS'
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  lastVisit: string;
  status: 'Active' | 'Inactive';
  history: MedicalRecord[];
}

export interface MedicalRecord {
  date: string;
  diagnosis: string;
  doctor: string;
  notes: string;
  prescription: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface BillingRecord {
  id: string;
  patientName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  items: { description: string; cost: number }[];
}

export interface AIInsight {
  summary: string;
  recommendations: string[];
  riskLevel: 'Low' | 'Moderate' | 'High';
}
