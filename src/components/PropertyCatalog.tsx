"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { Property } from "@/types/property";
import { getProperties } from "@/lib/properties";
import PropertyCard from "./PropertyCard";
import ContactModal from "./ContactModal";

type Filtro = "all" | "venta" | "arriendo" | "casa" | "depto";

const CHIPS: { value: Filtro; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "venta", label: "En venta" },
  { value: "arriendo", label: "En arriendo" },
  { value: "casa", label: "Casas" },
  { value: "depto", label: "Departamentos" },
];

export default function PropertyCatalog() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState<Filtro>("all");
  const [texto, setTexto] = useState("");
  const [textoBuscado, setTextoBuscado] = useState("");
  const [consultaProperty, setConsultaProperty] = useState<Property | null>(null);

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
      if (filtro === "depto" && p.tipo !== "depto" && p.tipo !== "studio") return false;
      if (textoBuscado && !p.comuna.toLowerCase().includes(textoBuscado.toLowerCase())) return false;
      return true;
    });
  }, [properties, filtro, textoBuscado]);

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
            className="mx-auto flex max-w-xl flex-col gap-1.5 rounded-[10px] border border-borde bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.07)] sm:flex-row sm:items-center"
          >
            <select
              value={filtro === "casa" || filtro === "depto" ? filtro : ""}
              onChange={(e) => setFiltro((e.target.value || "all") as Filtro)}
              className="rounded-md bg-transparent px-3 py-2 text-[15px] text-gris-suave outline-none sm:min-w-[130px] sm:rounded-none sm:border-r sm:border-borde"
            >
              <option value="">Cualquier tipo</option>
              <option value="casa">Casa</option>
              <option value="depto">Departamento</option>
            </select>
            <input
              type="text"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Comuna o sector…"
              className="flex-1 bg-transparent px-3 py-2 text-[15px] outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap rounded-lg bg-verde px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-verde-med"
            >
              🔍 Buscar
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
              No encontramos propiedades con esos filtros.
            </p>
          )}
        </div>
      </div>

      <ContactModal property={consultaProperty} onClose={() => setConsultaProperty(null)} />
    </>
  );
}
