import type { Property } from "@/types/property";

export function getIcono(tipo: Property["tipo"]) {
  if (tipo === "casa") return "🏠";
  if (tipo === "oficina") return "💼";
  return "🏢";
}
