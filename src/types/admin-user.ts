export type AdminRole = "admin" | "agente";

export interface AdminUser {
  email: string;
  role: AdminRole;
  nombre: string;
  createdAt: number;
}
