
import React, { useMemo } from 'react';
import { Lead, Priority } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, ComposedChart, Line, AreaChart, Area
} from 'recharts';

interface DashboardProps {
  leads: Lead[];
}

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4'];

const Dashboard: React.FC<DashboardProps> = ({ leads }) => {
  const stats = useMemo(() => {
    const userStats: Record<string, number> = {};
    const actionStats: Record<string, number> = {};
    const provinceStats: Record<string, number> = {};
    
    let c1Count = leads.length;
    let c2Count = 0;
    let c3Count = 0;

    leads.forEach(l => {
      userStats[l.usuario] = (userStats[l.usuario] || 0) + 1;
      actionStats[l.accionSugerida1] = (actionStats[l.accionSugerida1] || 0) + 1;
      provinceStats[l.provincia] = (provinceStats[l.provincia] || 0) + 1;
      
      if (l.fecha2) c2Count++;
      if (l.fecha3) c3Count++;
    });

    const funnelData = [
      { step: 'C1: Captura', value: c1Count, fill: '#6366f1' },
      { step: 'C2: Gestión', value: c2Count, fill: '#8b5cf6' },
      { step: 'C3: Cierre', value: c3Count, fill: '#10b981' }
    ];

    return {
      total: leads.length,
      users: Object.entries(userStats).map(([name, value]) => ({ name, value })),
      actions: Object.entries(actionStats).map(([name, value]) => ({ 
        name: name.length > 25 ? name.substring(0, 25) + '...' : name, 
        value 
      })),
      provinces: Object.entries(provinceStats).map(([name, value]) => ({ name, value })),
      funnelData,
      c2Rate: Math.round((c2Count / c1Count) * 100) || 0
    };
  }, [leads]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* KPI Principal */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Prospectos GIT" value={stats.total} icon="fa-layer-group" color="bg-indigo-600" />
        <KPICard title="Efectividad C2" value={`${stats.c2Rate}%`} icon="fa-chart-pie" color="bg-indigo-500" />
        <KPICard title="Conversión Final (C3)" value={stats.funnelData[2].value} icon="fa-check-double" color="bg-green-500" />
        <KPICard title="Zonas Activas" value={stats.provinces.length} icon="fa-map-pin" color="bg-blue-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Embudo de Seguimiento */}
        <ChartBox title="Embudo de Progresión (C1 -> C3)" className="lg:col-span-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.funnelData} layout="vertical" margin={{ left: 40, right: 40 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="step" type="category" axisLine={false} tickLine={false} style={{fontSize: '10px', fontWeight: 'bold'}} width={80} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
              <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40}>
                {stats.funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        {/* Rendimiento por Usuario */}
        <ChartBox title="Leads por Ejecutivo" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stats.users}>
              <defs>
                <linearGradient id="colorUser" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{fontSize: '10px', fontWeight: 'bold'}} />
              <YAxis axisLine={false} tickLine={false} style={{fontSize: '10px'}} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorUser)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartBox>

        {/* Acciones Sugeridas */}
        <ChartBox title="Distribución de Sugerencias C1" className="lg:col-span-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={stats.actions} innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value">
                {stats.actions.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartBox>

        {/* Geografía */}
        <ChartBox title="Presencia Provincial" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.provinces}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} style={{fontSize: '9px', fontWeight: 'bold'}} />
              <YAxis axisLine={false} tickLine={false} style={{fontSize: '10px'}} />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, icon, color }: { title: string, value: string | number, icon: string, color: string }) => (
  <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{title}</p>
      <p className="text-3xl font-black text-gray-900 mt-1">{value}</p>
    </div>
    <div className={`h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${color}`}>
      <i className={`fa-solid ${icon} text-2xl`}></i>
    </div>
  </div>
);

const ChartBox = ({ title, children, className }: { title: string, children: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 h-[22rem] ${className}`}>
    <h3 className="text-xs font-black text-indigo-900 uppercase tracking-widest mb-6 flex items-center gap-2">
      <div className="w-1.5 h-4 bg-indigo-600 rounded-full"></div>
      {title}
    </h3>
    <div className="h-64">{children}</div>
  </div>
);

export default Dashboard;
