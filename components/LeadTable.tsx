
import React, { useState, useMemo } from 'react';
import { Lead, Priority } from '../types';
import { CATEGORY_MAP, MANUAL_ACTIONS, FOLLOW_UP_DATES, RUBROS, PROVINCIAS } from '../constants';

interface LeadTableProps {
  leads: Lead[];
  onUpdateLead: (lead: Lead) => void;
}

const LeadTable: React.FC<LeadTableProps> = ({ leads, onUpdateLead }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRubro, setFilterRubro] = useState('');
  const [filterBase, setFilterBase] = useState('');
  const [filterProvincia, setFilterProvincia] = useState('');
  const [filterAccionSugerida1, setFilterAccionSugerida1] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      const matchSearch = l.empresa.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.codigo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchRubro = filterRubro ? l.rubro === filterRubro : true;
      const matchBase = filterBase ? l.base === filterBase : true;
      const matchProvincia = filterProvincia ? l.provincia === filterProvincia : true;
      const matchPriority = filterPriority ? l.priority === filterPriority : true;
      const matchAccion = filterAccionSugerida1 ? l.accionSugerida1.includes(filterAccionSugerida1) : true;
      
      return matchSearch && matchRubro && matchBase && matchProvincia && matchPriority && matchAccion;
    });
  }, [leads, searchTerm, filterRubro, filterBase, filterProvincia, filterPriority, filterAccionSugerida1]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingLead) {
      onUpdateLead(editingLead);
      setEditingLead(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Panel de Filtros Multidimensional */}
      <div className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
           <h3 className="text-xs font-black text-indigo-900 uppercase tracking-[0.2em] flex items-center gap-3">
             <i className="fa-solid fa-sliders text-indigo-400"></i>
             Centro de Operaciones (Hoja C2)
           </h3>
           <button 
             onClick={() => {
               setSearchTerm(''); setFilterRubro(''); setFilterBase(''); setFilterProvincia(''); setFilterAccionSugerida1(''); setFilterPriority('');
             }}
             className="text-[10px] font-black text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-full transition-all uppercase tracking-widest"
           >
             Limpiar Mesa
           </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
          <div className="lg:col-span-1">
            <label className="filter-label">Buscar Prospecto</label>
            <div className="relative">
              <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 text-xs"></i>
              <input 
                type="text" placeholder="Empresa o Código..." 
                className="filter-input pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="filter-label">Rubro</label>
            <select className="filter-input bg-white" value={filterRubro} onChange={(e) => setFilterRubro(e.target.value)}>
              <option value="">Todos</option>
              {RUBROS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="filter-label">Base GIT</label>
            <select className="filter-input bg-white" value={filterBase} onChange={(e) => setFilterBase(e.target.value)}>
              <option value="">Todas</option>
              <option value="Base Principal">Base Principal</option>
              <option value="GIT Migración">GIT Migración</option>
            </select>
          </div>
          <div>
            <label className="filter-label">Zona / Prov.</label>
            <select className="filter-input bg-white" value={filterProvincia} onChange={(e) => setFilterProvincia(e.target.value)}>
              <option value="">Todas</option>
              {PROVINCIAS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="filter-label">Prioridad (SEC)</label>
            <select className="filter-input bg-white" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
              <option value="">Todas</option>
              {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="filter-label">Sugerencia C1</label>
            <select className="filter-input bg-white" value={filterAccionSugerida1} onChange={(e) => setFilterAccionSugerida1(e.target.value)}>
              <option value="">Todas</option>
              {Array.from(new Set(Object.values(CATEGORY_MAP).map(v => v.action))).map(a => (
                <option key={a} value={a}>{a.length > 20 ? a.substring(0, 20) + '...' : a}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Tabla Principal */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="th-cbx">Prospecto & Base</th>
                <th className="th-cbx">Contacto & Tel</th>
                <th className="th-cbx">Sugerencia Manual</th>
                <th className="th-cbx">Estado de Flujo</th>
                <th className="th-cbx text-right pr-10">Gestión</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLeads.map(lead => (
                <tr key={lead.id} className="hover:bg-indigo-50/20 transition-all group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <PriorityDot priority={lead.priority} />
                      <div>
                        <div className="font-black text-indigo-950 text-sm leading-tight">{lead.empresa}</div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">
                          <span className="bg-gray-100 px-1.5 py-0.5 rounded">{lead.codigo}</span> • {lead.base}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-xs font-black text-gray-700">{lead.personaReferencia}</div>
                    <div className="text-[10px] text-gray-400 flex items-center gap-1.5 mt-1 font-bold">
                       <i className="fa-solid fa-phone text-indigo-300"></i> {lead.telefono1}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-[10px] font-black text-indigo-600 bg-indigo-50/80 px-3 py-1.5 rounded-xl border border-indigo-100">
                      {lead.accionSugerida1}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-2">
                       <MiniStep label="C1" done={true} />
                       <MiniStep label="C2" done={!!lead.fecha2} />
                       <MiniStep label="C3" done={!!lead.fecha3} />
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right pr-10">
                    <button 
                      onClick={() => setEditingLead(lead)}
                      className="px-5 py-2.5 bg-indigo-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transform active:scale-95 transition-all"
                    >
                      Seguimiento
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Línea de Tiempo de Contactos Realizados */}
      {editingLead && (
        <div className="fixed inset-0 bg-indigo-950/90 backdrop-blur-xl flex items-center justify-center z-50 p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden border border-white/20 animate-in zoom-in duration-300">
            {/* Header del Modal */}
            <div className="bg-indigo-900 p-10 text-white flex justify-between items-start relative overflow-hidden">
               <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full"></div>
               <div className="z-10">
                 <div className="flex items-center gap-3 mb-2">
                   <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-black tracking-[0.2em] uppercase">Expediente {editingLead.codigo}</span>
                   <span className="text-indigo-300 text-[10px] font-black uppercase">{editingLead.base}</span>
                 </div>
                 <h2 className="text-3xl font-black uppercase tracking-tighter">{editingLead.empresa}</h2>
                 <p className="text-indigo-200 mt-2 text-sm font-medium flex items-center gap-4">
                   <span><i className="fa-solid fa-user-tie mr-2"></i>{editingLead.personaReferencia}</span>
                   <span><i className="fa-solid fa-envelope mr-2"></i>{editingLead.email}</span>
                   <span><i className="fa-solid fa-phone mr-2"></i>{editingLead.telefono1}</span>
                 </p>
               </div>
               <button onClick={() => setEditingLead(null)} className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-red-500 transition-all group z-10">
                 <i className="fa-solid fa-xmark text-xl group-hover:rotate-90 transition-transform"></i>
               </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Timeline (Izquierda) */}
              <div className="lg:col-span-4 bg-gray-50/50 p-10 border-r border-gray-100">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-10 flex items-center gap-3">
                  <i className="fa-solid fa-clock-rotate-left"></i> Historial de Contactos
                </h3>
                <div className="space-y-12 relative before:content-[''] before:absolute before:left-4 before:top-2 before:bottom-0 before:w-0.5 before:bg-indigo-100">
                  {/* C1 Event */}
                  <TimelineEvent 
                    step="C1" 
                    title="Captura Inicial" 
                    date={editingLead.fecha1} 
                    content={editingLead.comentario1}
                    category={editingLead.categoria1}
                    color="indigo"
                  />
                  {/* C2 Event */}
                  {editingLead.fecha2 && (
                    <TimelineEvent 
                      step="C2" 
                      title="Gestión Ejecutiva" 
                      date={editingLead.fecha2} 
                      content={editingLead.comentario2}
                      action={editingLead.accion2}
                      color="red"
                    />
                  )}
                  {/* C3 Event */}
                  {editingLead.fecha3 && (
                    <TimelineEvent 
                      step="C3" 
                      title="Cierre / Avance Final" 
                      date={editingLead.fecha3} 
                      content={editingLead.comentario3}
                      action={editingLead.accion3}
                      color="green"
                    />
                  )}
                  {!editingLead.fecha2 && (
                    <div className="ml-10 py-4 px-6 bg-red-50 border border-red-100 rounded-2xl animate-pulse">
                      <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Pendiente de Contacto 2</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Formulario de Seguimiento (Derecha) */}
              <form onSubmit={handleUpdate} className="lg:col-span-8 p-12 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Slot para C2 */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-black">2</div>
                      <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Actualizar Segundo Contacto</h4>
                    </div>
                    <div className="space-y-4">
                      <FormField label="Semana de Gestión">
                        <select className="modal-input" value={editingLead.fecha2} onChange={(e) => setEditingLead({...editingLead, fecha2: e.target.value})}>
                          <option value="">Seleccionar...</option>
                          {FOLLOW_UP_DATES.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Acción Realizada">
                        <select className="modal-input" value={editingLead.accion2} onChange={(e) => setEditingLead({...editingLead, accion2: e.target.value})}>
                          <option value="">Seleccionar Acción...</option>
                          {MANUAL_ACTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Comentarios de la llamada">
                        <textarea rows={3} className="modal-input" placeholder="Detalle lo conversado..." value={editingLead.comentario2} onChange={(e) => setEditingLead({...editingLead, comentario2: e.target.value})} />
                      </FormField>
                    </div>
                  </div>

                  {/* Slot para C3 */}
                  <div className={`space-y-6 ${!editingLead.fecha2 ? 'opacity-30 grayscale pointer-events-none' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-green-100 text-green-600 flex items-center justify-center font-black">3</div>
                      <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Registrar Cierre / C3</h4>
                    </div>
                    <div className="space-y-4">
                      <FormField label="Semana de Cierre">
                        <select className="modal-input" value={editingLead.fecha3} onChange={(e) => setEditingLead({...editingLead, fecha3: e.target.value})}>
                          <option value="">Seleccionar...</option>
                          {FOLLOW_UP_DATES.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Próxima Acción Definitiva">
                        <select className="modal-input" value={editingLead.accion3} onChange={(e) => setEditingLead({...editingLead, accion3: e.target.value})}>
                          <option value="">Definir Próximo Paso...</option>
                          {MANUAL_ACTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                      </FormField>
                      <FormField label="Resultado Final de Tarea">
                        <textarea rows={3} className="modal-input" placeholder="Conclusión del seguimiento..." value={editingLead.comentario3} onChange={(e) => setEditingLead({...editingLead, comentario3: e.target.value})} />
                      </FormField>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end items-center gap-6 pt-10 border-t border-gray-100">
                   <button type="button" onClick={() => setEditingLead(null)} className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-600">Descartar Cambios</button>
                   <button type="submit" className="px-12 py-5 bg-indigo-900 text-white rounded-[1.5rem] text-xs font-black uppercase tracking-widest shadow-2xl shadow-indigo-200 hover:bg-black transform hover:-translate-y-1 transition-all">
                     Sincronizar a Base GIT
                   </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .filter-label { @apply block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5; }
        .filter-input {
          @apply w-full px-4 py-2.5 border border-gray-100 rounded-2xl text-xs font-bold outline-none transition-all;
        }
        .filter-input:focus { @apply border-indigo-400 ring-4 ring-indigo-50; }
        .th-cbx { @apply px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest; }
        .modal-input {
          @apply w-full px-4 py-3 border border-gray-100 rounded-2xl text-xs font-bold outline-none transition-all bg-gray-50/30;
        }
        .modal-input:focus { @apply bg-white border-indigo-500 ring-4 ring-indigo-50; }
      `}</style>
    </div>
  );
};

const PriorityDot = ({ priority }: { priority: string }) => {
  const color = priority.includes('URGENTE') ? 'bg-red-500' : 
                priority.includes('ALTA') ? 'bg-orange-500' : 
                priority.includes('MEDIA') ? 'bg-amber-500' : 'bg-indigo-400';
  return (
    <div className="relative">
      <div className={`w-3 h-3 rounded-full ${color} ${priority.includes('URGENTE') ? 'animate-pulse' : ''}`}></div>
      {priority.includes('URGENTE') && <div className={`absolute inset-0 w-3 h-3 rounded-full ${color} animate-ping opacity-75`}></div>}
    </div>
  );
};

const MiniStep = ({ label, done }: { label: string, done: boolean }) => (
  <div className={`px-2 py-0.5 rounded-md text-[8px] font-black border ${done ? 'bg-green-50 border-green-200 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-300'}`}>
    {label}
  </div>
);

const TimelineEvent = ({ step, title, date, content, category, action, color }: any) => (
  <div className="ml-10 relative">
    <div className={`absolute -left-10 top-0.5 w-8 h-8 rounded-xl bg-${color}-100 text-${color}-600 flex items-center justify-center font-black text-xs z-10 border-2 border-white`}>
      {step}
    </div>
    <div>
      <div className="flex items-center justify-between mb-1">
        <h4 className={`text-[11px] font-black text-${color}-600 uppercase tracking-widest`}>{title}</h4>
        <span className="text-[9px] font-bold text-gray-300">{date}</span>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        {category && <p className="text-[9px] font-black text-indigo-400 uppercase mb-2">Ref: {category}</p>}
        {action && <p className="text-[9px] font-black text-red-400 uppercase mb-2">Acción: {action}</p>}
        <p className="text-xs text-gray-600 leading-relaxed italic font-medium">"{content || 'Sin detalles registrados'}"</p>
      </div>
    </div>
  </div>
);

const FormField = ({ label, children }: { label: string, children: React.ReactNode }) => (
  <div>
    <label className="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5">{label}</label>
    {children}
  </div>
);

export default LeadTable;
