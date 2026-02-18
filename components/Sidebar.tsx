
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'leads' as ViewType, label: 'Base de Clientes', icon: 'fa-users' },
    { id: 'form' as ViewType, label: 'Nuevo Registro', icon: 'fa-file-signature' },
  ];

  return (
    <aside className="w-20 md:w-64 bg-indigo-900 text-white flex flex-col transition-all duration-300">
      <div className="p-6 flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
          <i className="fa-solid fa-box-open text-indigo-900 text-2xl"></i>
        </div>
        <span className="hidden md:block text-xl font-black tracking-wider uppercase">Capitalbox</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === item.id 
                ? 'bg-indigo-700 text-white shadow-lg' 
                : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-6`}></i>
            <span className="hidden md:block font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-indigo-800">
        <div className="bg-indigo-800 rounded-lg p-4 hidden md:block">
          <p className="text-xs text-indigo-300 uppercase font-bold mb-2">Estado del Sistema</p>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">GIT Sincronizado</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
