import type { Property } from "@/types/property";

export function getIcono(tipo: Property["tipo"]) {
  return tipo === "casa" ? "🏠" : "🏢";
}
