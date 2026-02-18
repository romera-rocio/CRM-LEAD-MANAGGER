
import { Priority, Lead } from './types';

export const PROVINCIAS = [
  'Buenos Aires', 'CABA', 'Córdoba', 'Santa Fe', 'Mendoza', 'Tucumán', 'Salta', 'Chaco', 'Entre Ríos', 'Neuquén'
];

export const RUBROS = [
  'Industria', 'Comercio', 'Servicios', 'Agro', 'Tecnología', 'Construcción', 'Logística', 'Salud'
];

export const CATEGORY_MAP: Record<string, { action: string, priority: Priority }> = {
  'OBJECION_PRECIO': { action: '⚠️ URGENTE - Negociar/Justificar precio', priority: Priority.A },
  'SOLICITA_COTIZACION': { action: '🔥 URGENTE - Enviar cotización', priority: Priority.A },
  'SIN_CONTACTO': { action: '📞 ALTA - Reintentar contacto inmediato', priority: Priority.B },
  'COTIZADO_SIN_RESPUESTA': { action: '📞 ALTA - Hacer seguimiento telefónico', priority: Priority.B },
  'SIN_RESPUESTA': { action: '📞 ALTA - Enviar recordatorio', priority: Priority.B },
  'COTIZADO': { action: '⏳ MEDIA - Seguimiento en 1 semana', priority: Priority.C },
  'PENDIENTE_INFO': { action: '⏳ MEDIA - Solicitar documentación faltante', priority: Priority.C },
  'DERIVADO': { action: 'ℹ️ MEDIA - Contactar persona de decisión', priority: Priority.C },
  'TIENE_PROVEEDOR': { action: '⏸️ BAJA - Mantener en base trimestral', priority: Priority.D },
  'INTERES_FUTURO': { action: '📅 BAJA - Agendar para próximo semestre', priority: Priority.D },
  'OTRO': { action: 'ℹ️ REVISAR - Analizar caso particular', priority: Priority.E }
};

export const MANUAL_ACTIONS = [
  'Llamada Realizada - Interesado',
  'Llamada Realizada - No contesta',
  'WhatsApp Enviado',
  'Email de Seguimiento',
  'Reunión Agendada',
  'Visita Comercial',
  'Cotización Enviada',
  'Objeción de Precio - En negociación',
  'Cierre de Venta',
  'Lead Perdido'
];

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export const FOLLOW_UP_DATES = MESES.flatMap(mes => [
  `${mes} - Semana 1-2`,
  `${mes} - Semana 2-3`,
  `${mes} - Semana 3-4`
]);

export const INITIAL_LEADS: Lead[] = [
  {
    id: '1',
    usuario: 'Ejecutivo 1',
    codigo: 'CBX-001',
    empresa: 'Logística Sur S.A.',
    email: 'ventas@logisur.com',
    origenProspecto: 'Google Ads',
    telefono1: '11 5555-1234',
    telefono2: '11 4444-5678',
    telefono3: '',
    personaReferencia: 'Carlos Gómez',
    localidad: 'Avellaneda',
    provincia: 'Buenos Aires',
    rubro: 'Logística',
    base: 'GIT Migración',
    priority: Priority.A,
    categoria1: 'SOLICITA_COTIZACION',
    accionSugerida1: '🔥 URGENTE - Enviar cotización',
    comentario1: 'Solicitó presupuesto para flota de 10 camiones.',
    fecha1: '15/05/2024',
    fecha2: '', categoria2: '', accion2: '', comentario2: '',
    fecha3: '', categoria3: '', accion3: '', comentario3: ''
  },
  {
    id: '2',
    usuario: 'Ejecutivo 2',
    codigo: 'CBX-002',
    empresa: 'TecnoAr',
    email: 'info@tecnoar.com.ar',
    origenProspecto: 'LinkedIn',
    telefono1: '351 222-3344',
    telefono2: '',
    telefono3: '',
    personaReferencia: 'Marta Díaz',
    localidad: 'Córdoba Capital',
    provincia: 'Córdoba',
    rubro: 'Tecnología',
    base: 'Base Principal',
    priority: Priority.B,
    categoria1: 'SIN_CONTACTO',
    accionSugerida1: '📞 ALTA - Reintentar contacto inmediato',
    comentario1: 'Llamamos pero daba ocupado.',
    fecha1: '16/05/2024',
    fecha2: 'Junio - Semana 1-2', categoria2: 'SEGUIMIENTO_ACTIVO', accion2: 'Llamada Realizada - No contesta', comentario2: 'Sigue sin atender.',
    fecha3: '', categoria3: '', accion3: '', comentario3: ''
  }
];
