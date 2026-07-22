"use client";

import { useState } from "react";
import type { Property, PropertyEstado } from "@/types/property";
import type { PropertyDraft } from "@/lib/admin-properties";
import { formatPropertyPrecio } from "@/lib/format-precio";
import PropertyForm from "./PropertyForm";

const ESTADOS: { value: PropertyEstado; label: string; dot: string }[] = [
  { value: "disponible", label: "Disponible", dot: "bg-[#27ae60]" },
  { value: "reservada", label: "Reservada", dot: "bg-[#e2973a]" },
  { value: "arrendada", label: "Arrendada", dot: "bg-[#1a3e6e]" },
  { value: "vendida", label: "Vendida", dot: "bg-gris-suave" },
];

export default function AdminPanel({
  properties,
  onSave,
  onDelete,
  onUpdateEstado,
}: {
  properties: Property[];
  onSave: (id: string | null, draft: PropertyDraft) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUpdateEstado: (property: Property, estado: PropertyEstado) => Promise<void>;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);

  const stats = {
    total: properties.length,
    venta: properties.filter((p) => p.op === "venta").length,
    arriendo: properties.filter((p) => p.op === "arriendo").length,
    dest: properties.filter((p) => p.dest).length,
  };

  function openNew() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(property: Property) {
    setEditing(property);
    setFormOpen(true);
  }

  async function handleSave(draft: PropertyDraft) {
    await onSave(editing?.id ?? null, draft);
    setFormOpen(false);
    setEditing(null);
  }

  async function handleDelete(property: Property) {
    if (confirm("¿Eliminar esta propiedad de las publicaciones?")) {
      await onDelete(property.id);
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={openNew}
          className="flex items-center gap-1.5 rounded-md bg-verde px-4 py-2 text-base font-semibold text-white transition hover:bg-verde-med"
        >
          + Nueva propiedad
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Publicaciones", value: stats.total },
          { label: "En venta", value: stats.venta },
          { label: "En arriendo", value: stats.arriendo },
          { label: "Destacadas", value: stats.dest, dorado: true },
        ].map((s) => (
          <div key={s.label} className="rounded-[10px] border border-borde bg-white px-4 py-3.5">
            <div className="mb-1 text-[13px] uppercase tracking-[.06em] text-gris-suave">
              {s.label}
            </div>
            <div className={`text-[29px] ${s.dorado ? "text-dorado" : "text-verde"}`}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <PropertyForm
          property={editing}
          onSave={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      )}

      <div className="overflow-x-auto rounded-xl border border-borde bg-white">
        <table className="w-full min-w-[640px] border-collapse text-base">
          <thead>
            <tr className="bg-crema">
              {["Propiedad", "Operación", "Precio", "Comuna", "Estado", "Acciones"].map((h) => (
                <th
                  key={h}
                  className="border-b border-borde px-3.5 py-2.5 text-left text-[13px] font-semibold uppercase tracking-[.05em] text-gris-suave"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id} className="hover:bg-crema">
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">
                  <div className="font-medium text-gris-texto">{p.titulo}</div>
                  <div className="text-sm text-gris-suave">
                    {p.tipo} · {p.m2} m² · {p.dorm}D/{p.banos}B
                  </div>
                </td>
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[13px] font-semibold ${
                      p.op === "venta" ? "bg-[#e8f4eb] text-verde" : "bg-[#e8f0f8] text-[#1a3e6e]"
                    }`}
                  >
                    {p.op === "venta" ? "Venta" : "Arriendo"}
                  </span>
                </td>
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">
                  {formatPropertyPrecio(p)}
                </td>
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">{p.comuna}</td>
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                        ESTADOS.find((e) => e.value === p.estado)?.dot ?? "bg-gris-suave"
                      }`}
                    />
                    <select
                      value={p.estado}
                      onChange={(e) => onUpdateEstado(p, e.target.value as PropertyEstado)}
                      className="rounded-md border border-borde bg-white px-2 py-1 text-sm outline-none focus:border-verde"
                    >
                      {ESTADOS.map((e) => (
                        <option key={e.value} value={e.value}>
                          {e.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
                <td className="border-b border-crema-oscuro px-3.5 py-2.5">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => openEdit(p)}
                      className="rounded-md border border-borde px-2.5 py-1 text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
                    >
                      ✏ Editar
                    </button>
                    <button
                      onClick={() => handleDelete(p)}
                      className="rounded-md border border-borde px-2.5 py-1 text-sm text-gris-suave transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {properties.length === 0 && (
          <p className="px-4 py-8 text-center text-base text-gris-suave">
            Aún no hay propiedades publicadas.
          </p>
        )}
      </div>
    </div>
  );
}
