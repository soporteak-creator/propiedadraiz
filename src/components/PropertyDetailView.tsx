"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyDetailActions from "@/components/PropertyDetailActions";
import PropertyMap from "@/components/PropertyMap";
import PropertyGallery from "@/components/PropertyGallery";
import SimilarProperties from "@/components/SimilarProperties";
import ShareButtons from "@/components/ShareButtons";
import FavoriteButton from "@/components/FavoriteButton";
import { getPropertyById, getSimilarProperties } from "@/lib/properties";
import { formatPropertyPrecio } from "@/lib/format-precio";
import type { Property } from "@/types/property";

const ESTADO_BANNER: Record<string, { text: string; className: string } | undefined> = {
  reservada: {
    text: "🔒 Esta propiedad se encuentra reservada.",
    className: "bg-dorado/15 text-dorado border-dorado/40",
  },
  arrendada: {
    text: "🏠 Esta propiedad ya fue arrendada.",
    className: "bg-[#e8f0f8] text-[#1a3e6e] border-[#c3d7ee]",
  },
  vendida: {
    text: "✅ Esta propiedad ya fue vendida.",
    className: "bg-crema-oscuro text-gris-suave border-borde",
  },
};

export default function PropertyDetailView({ id }: { id: string }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [similares, setSimilares] = useState<Property[]>([]);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const loading = id !== loadedId;

  useEffect(() => {
    if (!id) return;
    let active = true;
    getPropertyById(id).then(async (p) => {
      if (!active) return;
      setProperty(p);
      if (p) {
        const sim = await getSimilarProperties(p);
        if (active) setSimilares(sim);
      }
      setLoadedId(id);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-8">
          <p className="text-base text-gris-suave">Cargando propiedad…</p>
        </main>
        <Footer />
      </>
    );
  }

  if (!property) {
    return (
      <>
        <Header />
        <main className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-8">
          <p className="mb-4 text-base text-gris-suave">No encontramos esta propiedad.</p>
          <Link href="/" className="text-verde hover:underline">
            ← Volver a propiedades
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const banner = ESTADO_BANNER[property.estado];
  const mapQuery = property.direccion
    ? `${property.direccion}, Chile`
    : `${property.comuna}, Chile`;
  const publicado = new Date(property.createdAt).toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-8">
        <Link href="/" className="mb-6 inline-block text-base text-gris-suave hover:text-verde">
          ← Volver a propiedades
        </Link>

        {banner && (
          <div className={`mb-6 rounded-md border px-4 py-3 text-base font-medium ${banner.className}`}>
            {banner.text}
          </div>
        )}

        <div className="mb-6">
          <PropertyGallery property={property} />
        </div>

        <h1 className="mb-1 font-serif text-3xl text-verde sm:text-4xl">{property.titulo}</h1>
        <p className="mb-4 text-base text-gris-suave">{property.comuna}</p>
        <div className="mb-6 text-3xl text-verde">{formatPropertyPrecio(property)}</div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <ShareButtons property={property} />
          <FavoriteButton propertyId={property.id} />
        </div>

        <div className="mb-6 flex flex-wrap gap-4 border-y border-borde py-4 text-base text-gris-suave">
          {property.dorm !== "0" && <span>🛏 {property.dorm} dormitorios</span>}
          {property.banos !== "0" && <span>🚿 {property.banos} baños</span>}
          <span>📐 {property.m2} m²</span>
          {property.est !== "0" && <span>🚗 {property.est} estacionamientos</span>}
        </div>

        <p className="mb-8 leading-relaxed text-gris-texto">{property.desc}</p>

        <div className="mb-8 grid grid-cols-1 gap-x-6 gap-y-3 rounded-xl border border-borde bg-white p-5 text-base sm:grid-cols-2">
          <div>
            <span className="text-gris-suave">Comuna: </span>
            {property.comuna}
          </div>
          {property.direccion && (
            <div>
              <span className="text-gris-suave">Dirección: </span>
              {property.direccion}
            </div>
          )}
          {property.anoConstruccion && (
            <div>
              <span className="text-gris-suave">Año de construcción: </span>
              {property.anoConstruccion}
            </div>
          )}
          {property.gastosComunes && (
            <div>
              <span className="text-gris-suave">Gastos comunes: </span>
              {property.gastosComunes}
            </div>
          )}
          <div>
            <span className="text-gris-suave">Publicado: </span>
            {publicado}
          </div>
        </div>

        <h2 className="mb-3 font-serif text-xl text-verde">Ubicación</h2>
        <div className="mb-8">
          <PropertyMap query={mapQuery} />
        </div>

        <PropertyDetailActions property={property} />
      </main>

      <SimilarProperties properties={similares} />

      <Footer />
    </>
  );
}
