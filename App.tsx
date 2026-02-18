
import React, { useState, useEffect } from 'react';
import { Lead, ViewType } from './types';
import { INITIAL_LEADS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LeadTable from './components/LeadTable';
import LeadForm from './components/LeadForm';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('dashboard');
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('capitalbox_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem('capitalbox_leads', JSON.stringify(leads));
  }, [leads]);

  const addLead = (newLead: Lead) => {
    setLeads([...leads, newLead]);
    setView('leads');
  };

  const updateLead = (updatedLead: Lead) => {
    setLeads(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
      <Sidebar activeView={view} setView={setView} />
      
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {view === 'dashboard' && 'Tablero de Métricas (Locker Style)'}
              {view === 'leads' && 'Gestión de Prospectos'}
              {view === 'form' && 'Nuevo Formulario de Cliente'}
            </h1>
            <p className="text-gray-500 mt-1">Capitalbox Management System v2.0</p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="hidden md:block text-right">
                <p className="text-sm font-semibold text-gray-700">Usuario Ejecutivo</p>
                <p className="text-xs text-gray-400">Panel de Control</p>
             </div>
             <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
               UE
             </div>
          </div>
        </header>

        {view === 'dashboard' && <Dashboard leads={leads} />}
        {view === 'leads' && <LeadTable leads={leads} onUpdateLead={updateLead} />}
        {view === 'form' && <LeadForm onAddLead={addLead} />}
      </main>
    </div>
  );
};

export default App;
