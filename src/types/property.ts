export type PropertyOperation = "venta" | "arriendo";

export type PropertyType = "casa" | "depto" | "oficina";

export type PropertyEstado = "disponible" | "reservada" | "arrendada" | "vendida";

export type PropertyMoneda = "UF" | "CLP";

export interface Property {
  id: string;
  op: PropertyOperation;
  tipo: PropertyType;
  titulo: string;
  desc: string;
  precioValor: number;
  precioMoneda: PropertyMoneda;
  region?: string;
  comuna: string;
  direccion?: string;
  dorm: string;
  banos: string;
  m2: string;
  est: string;
  dest: boolean;
  estado: PropertyEstado;
  gastosComunes?: string;
  anoConstruccion?: string;
  img: string;
  images?: string[];
  seoTitle?: string;
  seoDescription?: string;
  createdAt: number;
}
