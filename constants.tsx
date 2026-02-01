
import React from 'react';
import { Patient, Appointment, BillingRecord } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P001',
    name: 'Sarah Johnson',
    age: 32,
    gender: 'Female',
    email: 'sarah.j@example.com',
    phone: '+1 234 567 8901',
    lastVisit: '2024-05-12',
    status: 'Active',
    history: [
      {
        date: '2024-05-12',
        diagnosis: 'Seasonal Allergies',
        doctor: 'Dr. Emily Chen',
        notes: 'Patient presented with sneezing and itchy eyes.',
        prescription: 'Loratadine 10mg daily'
      }
    ]
  },
  {
    id: 'P002',
    name: 'Michael Miller',
    age: 45,
    gender: 'Male',
    email: 'm.miller@example.com',
    phone: '+1 234 567 8902',
    lastVisit: '2024-05-10',
    status: 'Active',
    history: []
  },
  {
    id: 'P003',
    name: 'Elena Rodriguez',
    age: 28,
    gender: 'Female',
    email: 'elena.r@example.com',
    phone: '+1 234 567 8903',
    lastVisit: '2024-04-20',
    status: 'Active',
    history: []
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'A001',
    patientId: 'P001',
    patientName: 'Sarah Johnson',
    doctor: 'Dr. Emily Chen',
    date: '2024-05-20',
    time: '10:30 AM',
    reason: 'Follow-up Checkup',
    status: 'Confirmed'
  },
  {
    id: 'A002',
    patientId: 'P002',
    patientName: 'Michael Miller',
    doctor: 'Dr. James Wilson',
    date: '2024-05-20',
    time: '02:00 PM',
    reason: 'Routine Physical',
    status: 'Pending'
  }
];

export const MOCK_BILLING: BillingRecord[] = [
  {
    id: 'INV-1001',
    patientName: 'Sarah Johnson',
    date: '2024-05-12',
    amount: 150.00,
    status: 'Paid',
    items: [{ description: 'General Consultation', cost: 150.00 }]
  },
  {
    id: 'INV-1002',
    patientName: 'Michael Miller',
    date: '2024-05-10',
    amount: 200.00,
    status: 'Unpaid',
    items: [{ description: 'Blood Work', cost: 200.00 }]
  }
];
