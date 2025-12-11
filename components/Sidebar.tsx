import React from 'react';
import { AGENTS_LIST, getIcon } from '../constants';
import { AgentName } from '../types';

interface SidebarProps {
  activeAgent?: AgentName | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeAgent }) => {
  return (
    <aside className="w-full md:w-80 bg-white border-r border-gray-200 flex-shrink-0 md:min-h-[calc(100vh-80px)] overflow-y-auto">
      <div className="p-6">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 border-b pb-2">
          Sub-Agen Fungsional
        </h3>
        <ul className="space-y-3">
          {AGENTS_LIST.map((agent) => {
            const isActive = activeAgent === agent.name;
            return (
              <li 
                key={agent.id}
                className={`group relative p-4 rounded-xl transition-all duration-300 border ${
                  isActive 
                    ? 'bg-medical-50 border-medical-500 shadow-sm' 
                    : 'bg-white border-gray-100 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`mt-1 p-2 rounded-lg ${isActive ? 'bg-medical-100 text-medical-700' : 'bg-gray-100 text-gray-500 group-hover:bg-medical-50 group-hover:text-medical-600'}`}>
                    {getIcon(agent.iconName)}
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold ${isActive ? 'text-medical-900' : 'text-gray-700'}`}>
                      {agent.name}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                      {agent.description}
                    </p>
                  </div>
                </div>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-medical-500 rounded-l-xl"></div>
                )}
              </li>
            );
          })}
        </ul>
        
        <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-100 text-xs text-yellow-800">
          <strong>Catatan Profesor:</strong> Sistem ini menggunakan arsitektur modular. Koordinator akan memilih agen terbaik berdasarkan konteks kalimat.
        </div>
      </div>
    </aside>
  );
};