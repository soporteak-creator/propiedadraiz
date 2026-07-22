"use client";

import { useState } from "react";
import Image from "next/image";
import type { Property } from "@/types/property";
import { getIcono } from "@/lib/property-ui";

export default function PropertyGallery({ property }: { property: Property }) {
  const photos = [property.img, ...(property.images ?? [])].filter(Boolean);
  const [active, setActive] = useState(0);

  const badges = (
    <>
      <span
        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-sm font-semibold tracking-[.04em] ${
          property.op === "venta" ? "bg-[#e8f4eb] text-verde" : "bg-[#e8f0f8] text-[#1a3e6e]"
        }`}
      >
        {property.op === "venta" ? "Venta" : "Arriendo"}
      </span>
      {property.dest && (
        <span className="absolute right-3 top-3 rounded-full bg-gradient-to-br from-dorado to-dorado-claro px-3 py-1 text-sm font-semibold text-white">
          ★ Destacada
        </span>
      )}
    </>
  );

  if (photos.length === 0) {
    return (
      <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-xl border border-borde bg-crema-oscuro sm:h-96">
        <Image
          src="/logo-raiz.png"
          alt=""
          width={160}
          height={160}
          className="pointer-events-none absolute w-40 opacity-10"
        />
        <span className="relative z-10 text-7xl">{getIcono(property.tipo)}</span>
        {badges}
      </div>
    );
  }

  return (
    <div>
      <div className="relative mb-2 h-72 overflow-hidden rounded-xl border border-borde bg-crema-oscuro sm:h-96">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photos[active]}
          alt={property.titulo}
          className="h-full w-full object-cover"
        />
        {badges}
      </div>
      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((url, i) => (
            <button
              key={url + i}
              onClick={() => setActive(i)}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition ${
                active === i ? "border-verde" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
