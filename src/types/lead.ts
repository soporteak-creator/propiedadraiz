export type LeadEstado = "nuevo" | "contactado" | "cerrado";

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
  estado: LeadEstado;
  notas: string;
  createdAt: number;
}
