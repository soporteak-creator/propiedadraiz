import type { Property } from "@/types/property";

export function formatPrecio(valor: number, moneda: "UF" | "CLP"): string {
  const formatted = new Intl.NumberFormat("es-CL").format(valor);
  return moneda === "UF" ? `UF ${formatted}` : `$${formatted}`;
}

export function formatPropertyPrecio(property: Pick<Property, "precioValor" | "precioMoneda">): string {
  return formatPrecio(property.precioValor, property.precioMoneda);
}
