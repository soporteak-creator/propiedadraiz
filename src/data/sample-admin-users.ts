import type { AdminUser } from "@/types/admin-user";

export const sampleAdminUsers: AdminUser[] = [
  {
    email: "demo@propiedadraiz.cl",
    role: "admin",
    nombre: "Usuario demo",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
  },
];
