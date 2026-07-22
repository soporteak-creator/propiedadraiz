import type { Client } from "@/types/client";

export const sampleClients: Client[] = [
  {
    id: "client-1",
    nombre: "Andrea Soto",
    telefono: "+56 9 5555 1111",
    email: "andrea.soto@example.com",
    notas: "Cerró arriendo de depto en Ñuñoa. Buena pagadora, posible referido.",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
  },
];
