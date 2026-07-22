"use client";

import { useState } from "react";
import type { Lead, LeadEstado } from "@/types/lead";

const ESTADOS: { value: LeadEstado; label: string; dot: string }[] = [
  { value: "nuevo", label: "Nuevo", dot: "bg-[#2d6a32]" },
  { value: "contactado", label: "Contactado", dot: "bg-[#e2973a]" },
  { value: "cerrado", label: "Cerrado", dot: "bg-gris-suave" },
];

function LeadCard({
  lead,
  onUpdate,
  onDelete,
  onConvert,
}: {
  lead: Lead;
  onUpdate: (id: string, changes: Partial<Omit<Lead, "id">>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onConvert: (lead: Lead) => Promise<void>;
}) {
  const [notas, setNotas] = useState(lead.notas);

  return (
    <div className="rounded-xl border border-borde bg-white p-4">
      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="font-medium text-gris-texto">{lead.nombre}</div>
          <div className="text-sm text-gris-suave">
            {lead.telefono} · {lead.email}
          </div>
          <div className="text-sm text-gris-suave">
            {lead.propertyId === "general" ? (
              <span className="text-dorado">Consulta general (sin propiedad específica)</span>
            ) : (
              <>
                Consulta por: <span className="text-verde">{lead.propertyTitle}</span>
              </>
            )}
          </div>
        </div>
        <select
          value={lead.estado}
          onChange={(e) => onUpdate(lead.id, { estado: e.target.value as LeadEstado })}
          className="rounded-md border border-borde px-2 py-1 text-sm outline-none focus:border-verde"
        >
          {ESTADOS.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-3 rounded-md bg-crema px-3 py-2 text-base text-gris-texto">{lead.mensaje}</p>

      <label className="mb-3 flex flex-col gap-1">
        <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
          Notas internas
        </span>
        <textarea
          value={notas}
          onChange={(e) => setNotas(e.target.value)}
          onBlur={() => {
            if (notas !== lead.notas) onUpdate(lead.id, { notas });
          }}
          placeholder="Seguimiento, próxima acción…"
          className="min-h-[50px] resize-y rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onConvert(lead)}
          className="rounded-md bg-verde px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-verde-med"
        >
          Convertir a cliente
        </button>
        <button
          onClick={() => onDelete(lead.id)}
          className="rounded-md border border-borde px-3 py-1.5 text-sm text-gris-suave transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default function LeadsPanel({
  leads,
  onUpdate,
  onDelete,
  onConvert,
}: {
  leads: Lead[];
  onUpdate: (id: string, changes: Partial<Omit<Lead, "id">>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onConvert: (lead: Lead) => Promise<void>;
}) {
  const stats = {
    nuevo: leads.filter((l) => l.estado === "nuevo").length,
    contactado: leads.filter((l) => l.estado === "contactado").length,
    cerrado: leads.filter((l) => l.estado === "cerrado").length,
  };

  return (
    <div>
      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          { label: "Nuevos", value: stats.nuevo },
          { label: "Contactados", value: stats.contactado },
          { label: "Cerrados", value: stats.cerrado },
        ].map((s) => (
          <div key={s.label} className="rounded-[10px] border border-borde bg-white px-4 py-3.5">
            <div className="mb-1 text-[13px] uppercase tracking-[.06em] text-gris-suave">
              {s.label}
            </div>
            <div className="text-[29px] text-verde">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            onUpdate={onUpdate}
            onDelete={onDelete}
            onConvert={onConvert}
          />
        ))}
        {leads.length === 0 && (
          <p className="rounded-xl border border-borde bg-white py-8 text-center text-base text-gris-suave">
            Aún no hay consultas de interesados.
          </p>
        )}
      </div>
    </div>
  );
}
