"use client";

import { useState } from "react";
import type { Property } from "@/types/property";
import PropertyCard from "./PropertyCard";
import ContactModal from "./ContactModal";

export default function SimilarProperties({ properties }: { properties: Property[] }) {
  const [consultaProperty, setConsultaProperty] = useState<Property | null>(null);

  if (properties.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-8">
      <h2 className="mb-4 font-serif text-xl text-verde">Propiedades similares</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} onConsultar={setConsultaProperty} />
        ))}
      </div>
      <ContactModal property={consultaProperty} onClose={() => setConsultaProperty(null)} />
    </section>
  );
}
