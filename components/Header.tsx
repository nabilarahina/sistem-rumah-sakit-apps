import React from 'react';
import { Activity } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-medical-900 text-white shadow-lg border-b-4 border-accent-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/10 rounded-full">
            <Activity className="w-6 h-6 text-accent-500" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">SAAPS</h1>
            <p className="text-xs md:text-sm text-medical-100 font-light">Sistem Koordinasi Agen Pintar Rumah Sakit</p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-xs text-medical-100 bg-medical-800 px-3 py-1 rounded-full border border-medical-700">
             Infrastruktur Cerdas Berbasis Google AI Studio
          </p>
        </div>
      </div>
    </header>
  );
};