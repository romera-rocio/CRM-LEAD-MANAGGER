
import React, { useState } from 'react';
import { Lead, Priority } from '../types';
import { CATEGORY_MAP, PROVINCIAS, RUBROS } from '../constants';

interface LeadFormProps {
  onAddLead: (lead: Lead) => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ onAddLead }) => {
  const [formData, setFormData] = useState<Partial<Lead>>({
    usuario: 'Ejecutivo CaptalBox',
    origenProspecto: 'Manual',
    base: 'Base Principal',
    fecha1: new Date().toLocaleDateString(),
    provincia: '',
    rubro: '',
    categoria1: '',
    telefono1: '',
    telefono2: '',
    telefono3: '',
    empresa: '',
    personaReferencia: '',
    email: '',
    localidad: ''
  });

  const handleCategoryChange = (cat: string) => {
    const map = CATEGORY_MAP[cat];
    if (map) {
      setFormData(prev => ({
        ...prev,
        categoria1: cat,
        accionSugerida1: map.action,
        priority: map.priority
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      ...formData as Lead,
      id: Date.now().toString(),
      codigo: 'CBX-' + Math.floor(1000 + Math.random() * 9000),
      fecha2: '', categoria2: '', accion2: '', comentario2: '',
      fecha3: '', categoria3: '', accion3: '', comentario3: ''
    };
    onAddLead(newLead);
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-xl shadow-indigo-100/50 border border-gray-100 max-w-5xl mx-auto overflow-hidden">
      <div className="bg-indigo-900 p-10 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-40 -mt-40"></div>
        <h2 className="text-2xl font-black uppercase tracking-[0.2em]">Formulario de Captura</h2>
        <p className="text-indigo-300 text-sm mt-1 font-medium italic opacity-80">Sincronizado con Base GIT Capitalbox</p>
      </div>

      <form onSubmit={handleSubmit} className="p-10 space-y-12">
        <section>
          <SectionHeader icon="fa-building" title="Datos de la Empresa" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField label="Nombre Comercial" required>
              <input type="text" required className="input-cbx" onChange={e => setFormData({...formData, empresa: e.target.value})} />
            </FormField>
            <FormField label="Persona de Referencia" required>
              <input type="text" required className="input-cbx" onChange={e => setFormData({...formData, personaReferencia: e.target.value})} />
            </FormField>
            <FormField label="Email" required>
              <input type="email" required className="input-cbx" onChange={e => setFormData({...formData, email: e.target.value})} />
            </FormField>
            <FormField label="Provincia" required>
              <select required className="input-cbx bg-white" onChange={e => setFormData({...formData, provincia: e.target.value})}>
                <option value="">Seleccionar...</option>
                {PROVINCIAS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </FormField>
            <FormField label="Localidad" required>
              <input type="text" required className="input-cbx" onChange={e => setFormData({...formData, localidad: e.target.value})} />
            </FormField>
            <FormField label="Rubro" required>
              <select required className="input-cbx bg-white" onChange={e => setFormData({...formData, rubro: e.target.value})}>
                <option value="">Seleccionar...</option>
                {RUBROS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </FormField>
          </div>
        </section>

        <section>
          <SectionHeader icon="fa-phone" title="Canales de Contacto" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField label="Teléfono 1" required>
              <input type="tel" required className="input-cbx" onChange={e => setFormData({...formData, telefono1: e.target.value})} />
            </FormField>
            <FormField label="Teléfono 2">
              <input type="tel" className="input-cbx" onChange={e => setFormData({...formData, telefono2: e.target.value})} />
            </FormField>
            <FormField label="Teléfono 3">
              <input type="tel" className="input-cbx" onChange={e => setFormData({...formData, telefono3: e.target.value})} />
            </FormField>
          </div>
        </section>

        <section className="bg-gray-50/50 -mx-10 px-10 py-10 border-y border-gray-100">
          <SectionHeader icon="fa-robot" title="Contacto 1 (Pre-Sugerencia)" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField label="Categoría del Primer Contacto" required>
              <select 
                required 
                className="input-cbx bg-white border-indigo-200"
                onChange={e => handleCategoryChange(e.target.value)}
              >
                <option value="">Seleccionar...</option>
                {Object.keys(CATEGORY_MAP).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </FormField>
            <FormField label="Acción Sugerida Automatizada">
              <div className="px-4 py-3 bg-white border border-indigo-100 rounded-2xl text-[10px] font-black text-indigo-700 uppercase tracking-tighter">
                {formData.accionSugerida1 || 'Asignación automática mediante Categoría'}
              </div>
            </FormField>
            <div className="md:col-span-2">
              <FormField label="Resumen de la Conversación">
                <textarea rows={3} className="input-cbx" placeholder="Breve detalle del contacto inicial..." onChange={e => setFormData({...formData, comentario1: e.target.value})} />
              </FormField>
            </div>
          </div>
        </section>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado Prioridad:</span>
             {formData.priority ? (
               <span className="px-3 py-1 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-widest">
                 {formData.priority}
               </span>
             ) : (
               <span className="text-[10px] font-bold text-gray-300 italic">Esperando categoría...</span>
             )}
          </div>
          <div className="flex gap-4">
            <button type="reset" className="px-8 py-3 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-600">Reset</button>
            <button 
              type="submit" 
              className="px-10 py-4 bg-indigo-900 text-white rounded-2xl text-xs font-black uppercase shadow-2xl shadow-indigo-200 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Inyectar en Base GIT
            </button>
          </div>
        </div>
      </form>

      <style>{`
        .input-cbx {
          width: 100%;
          padding: 0.8rem 1.2rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 1.2rem;
          font-size: 0.85rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-cbx:focus {
          border-color: #6366f1;
        }
      `}</style>
    </div>
  );
};

const SectionHeader = ({ icon, title }: { icon: string, title: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
      <i className={`fa-solid ${icon}`}></i>
    </div>
    <h3 className="text-xs font-black text-indigo-900 uppercase tracking-widest">{title}</h3>
  </div>
);

const FormField = ({ label, children, required }: { label: string, children: React.ReactNode, required?: boolean }) => (
  <div>
    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
  </div>
);

export default LeadForm;
