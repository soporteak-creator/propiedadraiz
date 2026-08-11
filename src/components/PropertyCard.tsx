"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Property } from "@/types/property";
import { getIcono } from "@/lib/property-ui";
import { formatPropertyPrecio } from "@/lib/format-precio";
import { useFavorites } from "@/hooks/useFavorites";
import { propertyUrlSegment } from "@/lib/slug";

export default function PropertyCard({
  property,
  onConsultar,
}: {
  property: Property;
  onConsultar: (property: Property) => void;
}) {
  const { isFavorite, toggle } = useFavorites();
  const favorito = isFavorite(property.id);

  return (
    <Link
      href={`/propiedad/${propertyUrlSegment(property)}`}
      className="group overflow-hidden rounded-xl border border-borde bg-white transition hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,0,0,0.1)]"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-crema-oscuro">
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(property.id);
          }}
          aria-label={favorito ? "Quitar de favoritos" : "Agregar a favoritos"}
          className="absolute bottom-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gris-suave shadow transition hover:text-red-500"
        >
          <Heart className="h-[18px] w-[18px]" fill={favorito ? "#e0455f" : "none"} color={favorito ? "#e0455f" : "currentColor"} />
        </button>
        {property.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={property.img} alt={property.titulo} className="h-full w-full object-cover" />
        ) : (
          <>
            <Image
              src="/logo-raiz.png"
              alt=""
              width={80}
              height={80}
              className="pointer-events-none absolute w-20 opacity-10"
            />
            <span className="relative z-10 text-4xl">{getIcono(property.tipo)}</span>
          </>
        )}
        <span
          className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[13px] font-semibold tracking-[.04em] ${
            property.op === "venta" ? "bg-[#e8f4eb] text-verde" : "bg-[#e8f0f8] text-[#1a3e6e]"
          }`}
        >
          {property.op === "venta" ? "Venta" : "Arriendo"}
        </span>
        {property.dest && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-gradient-to-br from-dorado to-dorado-claro px-2.5 py-1 text-[12px] font-semibold text-white">
            ★ Destacada
          </span>
        )}
      </div>
      <div className="p-3.5">
        <div className="text-xl font-bold text-verde">{formatPropertyPrecio(property)}</div>
        <div className="mb-2.5 text-base text-gris-suave">
          {property.titulo} · {property.comuna}
        </div>
        <div className="flex gap-3 border-t border-crema-oscuro pt-2.5 text-[13px] text-gris-suave">
          {property.dorm !== "0" && (
            <span className="flex items-center gap-1">🛏 {property.dorm}</span>
          )}
          {property.banos !== "0" && (
            <span className="flex items-center gap-1">🚿 {property.banos}</span>
          )}
          <span className="flex items-center gap-1">📐 {property.m2} m²</span>
          {property.est !== "0" && (
            <span className="flex items-center gap-1">🚗 {property.est}</span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onConsultar(property);
          }}
          className="mt-3 w-full rounded-md border border-borde py-1.5 text-[14px] text-gris-suave transition hover:bg-crema hover:text-verde"
        >
          Consultar
        </button>
      </div>
    </Link>
  );
}
