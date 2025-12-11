import React from 'react';
import { AgentName, AgentDefinition } from './types';
import { 
  Stethoscope, 
  CalendarCheck, 
  Users, 
  FileBarChart, 
  Activity 
} from 'lucide-react';

export const AGENTS_LIST: AgentDefinition[] = [
  {
    id: '1',
    name: AgentName.MEDICAL,
    description: 'Menyediakan informasi medis yang divalidasi dan mudah dipahami.',
    iconName: 'Stethoscope'
  },
  {
    id: '2',
    name: AgentName.APPOINTMENT,
    description: 'Mengelola jadwal dokter, ruang operasi, dan janji temu pasien.',
    iconName: 'CalendarCheck'
  },
  {
    id: '3',
    name: AgentName.PATIENT,
    description: 'Mengurus pendaftaran, transfer, dan status pasien.',
    iconName: 'Users'
  },
  {
    id: '4',
    name: AgentName.REPORT,
    description: 'Menghasilkan laporan operasional dan keuangan rumah sakit (SIMRS).',
    iconName: 'FileBarChart'
  }
];

export const getIcon = (name: string, className?: string) => {
  const props = { className: className || "w-5 h-5" };
  switch (name) {
    case 'Stethoscope': return <Stethoscope {...props} />;
    case 'CalendarCheck': return <CalendarCheck {...props} />;
    case 'Users': return <Users {...props} />;
    case 'FileBarChart': return <FileBarChart {...props} />;
    case 'Activity': return <Activity {...props} />;
    default: return <Activity {...props} />;
  }
};