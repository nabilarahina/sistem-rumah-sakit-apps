import React from 'react';
import { SimulationResult, AgentName } from '../types';
import { getIcon } from '../constants';
import { ArrowRight, Bot, Info, Search } from 'lucide-react';

interface ResultDisplayProps {
  result: SimulationResult;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const isMedical = result.agent === AgentName.MEDICAL;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Routing Decision Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Bot className="w-4 h-4" />
            Keputusan Koordinator
          </h3>
          <span className="text-xs text-gray-400">{result.timestamp}</span>
        </div>
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Maksud Terdeteksi</span>
              <p className="text-lg font-bold text-gray-800">{result.intent}</p>
            </div>
            
            <ArrowRight className="hidden md:block w-6 h-6 text-gray-300" />
            
            <div className="flex-1">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Dialihkan Ke</span>
              <div className="flex items-center gap-2 mt-1 text-medical-700 font-semibold">
                {result.agent}
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-100">
             <div className="flex items-start gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <Search className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" />
                <span className="font-mono text-xs md:text-sm">{result.details}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Agent Response Card */}
      <div className={`rounded-xl border shadow-md overflow-hidden ${isMedical ? 'bg-medical-50 border-medical-200' : 'bg-white border-gray-200'}`}>
        <div className={`px-6 py-4 border-b flex items-center gap-3 ${isMedical ? 'bg-medical-100/50 border-medical-200' : 'bg-gray-50 border-gray-200'}`}>
           <div className={`p-2 rounded-lg ${isMedical ? 'bg-medical-500 text-white' : 'bg-gray-700 text-white'}`}>
             {isMedical ? getIcon('Stethoscope') : getIcon('Activity')}
           </div>
           <div>
             <h2 className={`font-bold text-lg ${isMedical ? 'text-medical-900' : 'text-gray-800'}`}>
               Respons Agen
             </h2>
             <p className="text-xs opacity-75">
               Diproses oleh {result.agent}
             </p>
           </div>
        </div>
        
        <div className="p-6">
          <div className="prose prose-sm md:prose-base max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
            {result.response}
          </div>

          {isMedical && (
            <div className="mt-6 flex items-start gap-3 p-4 bg-white rounded-lg border border-medical-100 shadow-sm">
              <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-1">Catatan Keamanan Medis</h4>
                <p className="text-xs text-gray-600">
                  Agen ini bertindak sebagai spesialis informasi medis. Tugasnya adalah memberikan jawaban yang akurat, ringkas, dan mudah dipahami (menghindari jargon teknis) mengenai kondisi atau perawatan, menggunakan sumber terpercaya melalui Pencarian Google. Selalu konsultasikan dengan dokter profesional.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};