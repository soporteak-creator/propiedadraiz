"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Home, MapPin, Search } from "lucide-react";
import type { Property } from "@/types/property";
import { getProperties } from "@/lib/properties";
import { useFavorites } from "@/hooks/useFavorites";
import PropertyCard from "./PropertyCard";
import ContactModal from "./ContactModal";

type Filtro = "all" | "venta" | "arriendo" | "casa" | "depto" | "oficina" | "favoritos";

const CHIPS: { value: Filtro; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "venta", label: "En venta" },
  { value: "arriendo", label: "En arriendo" },
  { value: "casa", label: "Casas" },
  { value: "depto", label: "Departamentos" },
  { value: "oficina", label: "Oficinas" },
  { value: "favoritos", label: "❤️ Favoritos" },
];

export default function PropertyCatalog() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState<Filtro>("all");
  const [texto, setTexto] = useState("");
  const [textoBuscado, setTextoBuscado] = useState("");
  const [consultaProperty, setConsultaProperty] = useState<Property | null>(null);
  const { favorites } = useFavorites();

  useEffect(() => {
    getProperties()
      .then(setProperties)
      .finally(() => setLoading(false));
  }, []);

  const filtradas = useMemo(() => {
    return properties.filter((p) => {
      if (filtro === "venta" && p.op !== "venta") return false;
      if (filtro === "arriendo" && p.op !== "arriendo") return false;
      if (filtro === "casa" && p.tipo !== "casa") return false;
      if (filtro === "depto" && p.tipo !== "depto") return false;
      if (filtro === "oficina" && p.tipo !== "oficina") return false;
      if (filtro === "favoritos" && !favorites.includes(p.id)) return false;
      if (textoBuscado && !p.comuna.toLowerCase().includes(textoBuscado.toLowerCase())) return false;
      return true;
    });
  }, [properties, filtro, textoBuscado, favorites]);

  return (
    <>
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden px-4 py-20 text-center sm:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1583279141845-e27d7729e7a6?w=1800&q=80&auto=format&fit=crop"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/40 to-white/60" />
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 text-[13px] font-bold uppercase tracking-[.18em] text-verde">
            Agente Inmobiliario · Chile
          </div>
          <h1 className="mb-3 font-serif text-[32px] leading-[1.15] text-verde sm:text-[52px]">
            Tu hogar, con las <em className="text-dorado not-italic">raíces</em> correctas
          </h1>
          <p className="mb-8 text-[17px] font-medium text-gris-texto">
            Propiedades residenciales en venta y arriendo, con respaldo legal garantizado en cada
            operación.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTextoBuscado(texto);
            }}
            className="mx-auto flex max-w-xl flex-col gap-2 rounded-2xl border-2 border-dorado/30 bg-white p-2 shadow-[0_10px_34px_rgba(31,68,35,0.14)] sm:flex-row sm:items-center sm:gap-0"
          >
            <div className="flex items-center gap-2 px-3 py-2 sm:min-w-[150px] sm:border-r sm:border-dorado/20">
              <Home className="h-4 w-4 shrink-0 text-dorado" />
              <select
                value={
                  filtro === "casa" || filtro === "depto" || filtro === "oficina" ? filtro : ""
                }
                onChange={(e) => setFiltro((e.target.value || "all") as Filtro)}
                className="w-full bg-transparent text-[15px] text-gris-suave outline-none"
              >
                <option value="">Cualquier tipo</option>
                <option value="casa">Casa</option>
                <option value="depto">Departamento</option>
                <option value="oficina">Oficina</option>
              </select>
            </div>
            <div className="flex flex-1 items-center gap-2 px-3 py-2">
              <MapPin className="h-4 w-4 shrink-0 text-dorado" />
              <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Comuna o sector…"
                className="w-full bg-transparent text-[15px] outline-none placeholder:text-gris-suave"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-verde to-verde-med px-6 py-3 text-[15px] font-semibold text-white transition hover:opacity-90"
            >
              <Search className="h-4 w-4" />
              Buscar
            </button>
          </form>
        </div>
      </section>

      <div className="border-b border-borde bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-2 sm:justify-start">
          {CHIPS.map((chip) => (
            <button
              key={chip.value}
              onClick={() => setFiltro(chip.value)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                filtro === chip.value
                  ? "border-verde bg-verde text-white"
                  : "border-borde text-gris-suave hover:bg-verde hover:text-white"
              }`}
            >
              {chip.label}
            </button>
          ))}
          <span className="w-full text-center text-sm text-gris-suave sm:ml-auto sm:w-auto sm:text-right">
            {filtradas.length} propiedad{filtradas.length === 1 ? "" : "es"}
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden bg-crema px-4 py-8 sm:px-8">
        <Image
          src="/logo-raiz.png"
          alt=""
          width={420}
          height={420}
          className="pointer-events-none absolute -bottom-16 -left-16 w-[420px] opacity-[.05]"
        />
        <Image
          src="/logo-raiz.png"
          alt=""
          width={340}
          height={340}
          className="pointer-events-none absolute -right-14 -top-14 w-[340px] -scale-x-100 opacity-[.05]"
        />
        <div className="relative z-10 mx-auto max-w-[1400px]">
          <div className="flex flex-wrap justify-center gap-5">
            {filtradas.map((property) => (
              <div key={property.id} className="w-full max-w-[320px] sm:w-[300px]">
                <PropertyCard property={property} onConsultar={setConsultaProperty} />
              </div>
            ))}
          </div>
          {loading && (
            <p className="py-12 text-center text-base text-gris-suave">Cargando propiedades…</p>
          )}
          {!loading && filtradas.length === 0 && (
            <p className="py-12 text-center text-base text-gris-suave">
              {filtro === "favoritos"
                ? "Aún no has guardado propiedades como favoritas. Toca el ❤️ en una propiedad para guardarla."
                : "No encontramos propiedades con esos filtros."}
            </p>
          )}
        </div>
      </div>

      <ContactModal property={consultaProperty} onClose={() => setConsultaProperty(null)} />
    </>
  );
}
