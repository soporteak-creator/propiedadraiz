export interface Client {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  notas: string;
  leadId?: string;
  createdAt: number;
}
