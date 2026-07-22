"use client";

import { useState } from "react";
import type { Client } from "@/types/client";
import type { ClientDraft } from "@/lib/clients";

const DEFAULT_DRAFT: ClientDraft = { nombre: "", telefono: "", email: "", notas: "" };

export default function ClientForm({
  client,
  onSave,
  onCancel,
}: {
  client: Client | null;
  onSave: (draft: ClientDraft) => Promise<void>;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<ClientDraft>(client ?? DEFAULT_DRAFT);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function set<K extends keyof ClientDraft>(key: K, value: ClientDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.nombre.trim()) {
      setError("Por favor completa el nombre.");
      return;
    }
    setError("");
    setSaving(true);
    await onSave(draft);
    setSaving(false);
  }

  return (
    <div className="mb-6 rounded-xl border border-borde bg-white p-6">
      <h3 className="mb-4 border-b border-borde pb-3 text-lg text-verde">
        {client ? "Editar cliente" : "Nuevo cliente"}
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Nombre</span>
          <input
            value={draft.nombre}
            onChange={(e) => set("nombre", e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Teléfono</span>
          <input
            value={draft.telefono}
            onChange={(e) => set("telefono", e.target.value)}
            placeholder="+56 9 XXXX XXXX"
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Email</span>
          <input
            type="email"
            value={draft.email}
            onChange={(e) => set("email", e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="col-span-full flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Notas internas
          </span>
          <textarea
            value={draft.notas}
            onChange={(e) => set("notas", e.target.value)}
            placeholder="Preferencias, historial, próximos pasos…"
            className="min-h-[70px] resize-y rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>

        {error && <p className="col-span-full text-sm text-red-600">{error}</p>}

        <div className="col-span-full mt-2 flex gap-2.5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-verde px-5 py-2 text-base font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
          >
            {saving ? "Guardando…" : "Guardar cliente"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-borde px-4 py-2 text-base text-gris-suave transition hover:bg-crema"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
