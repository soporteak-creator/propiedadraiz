"use client";

import { useState } from "react";
import type { Property } from "@/types/property";
import ContactModal from "./ContactModal";

export default function PropertyDetailActions({ property }: { property: Property }) {
  const [open, setOpen] = useState(false);

  if (property.estado !== "disponible") {
    return (
      <p className="rounded-md border border-borde bg-crema px-4 py-3 text-base text-gris-suave">
        Esta propiedad ya no está disponible para consultas.
      </p>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full rounded-md bg-verde py-3 text-base font-semibold text-white transition hover:bg-verde-med sm:w-auto sm:px-8"
      >
        Consultar por esta propiedad
      </button>
      <ContactModal property={open ? property : null} onClose={() => setOpen(false)} />
    </>
  );
}
