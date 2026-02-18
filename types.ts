
export enum Priority {
  A = 'A - URGENTE',
  B = 'B - ALTA',
  C = 'C - MEDIA',
  D = 'D - BAJA',
  E = 'E - INFORMATIVO'
}

export interface Lead {
  id: string;
  usuario: string;
  codigo: string;
  empresa: string;
  email: string;
  origenProspecto: string;
  telefono1: string;
  telefono2: string;
  telefono3: string; // Campo solicitado específicamente
  personaReferencia: string;
  localidad: string;
  provincia: string;
  rubro: string;
  base: string;
  priority: Priority;

  // Contacto 1 (Captura inicial / VLOOKUP Logic)
  categoria1: string;
  accionSugerida1: string;
  comentario1: string;
  fecha1: string;

  // Contacto 2 (Workspace del Ejecutivo)
  fecha2: string;
  categoria2: string;
  accion2: string;
  comentario2: string;

  // Contacto 3 (Seguimiento avanzado)
  fecha3: string;
  categoria3: string;
  accion3: string;
  comentario3: string;
}

export type ViewType = 'dashboard' | 'leads' | 'form';
