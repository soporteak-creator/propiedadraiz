"use client";

import { useState } from "react";
import type { Client } from "@/types/client";
import type { ClientDraft } from "@/lib/clients";
import ClientForm from "./ClientForm";

export default function ClientsPanel({
  clients,
  onSave,
  onDelete,
}: {
  clients: Client[];
  onSave: (id: string | null, draft: ClientDraft) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);

  async function handleSave(draft: ClientDraft) {
    await onSave(editing?.id ?? null, draft);
    setFormOpen(false);
    setEditing(null);
  }

  async function handleDelete(client: Client) {
    if (confirm(`¿Eliminar a ${client.nombre} de tus clientes?`)) {
      await onDelete(client.id);
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
          className="rounded-md bg-verde px-4 py-2 text-base font-semibold text-white transition hover:bg-verde-med"
        >
          + Nuevo cliente
        </button>
      </div>

      {formOpen && (
        <ClientForm
          client={editing}
          onSave={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      )}

      <div className="flex flex-col gap-3">
        {clients.map((client) => (
          <div key={client.id} className="rounded-xl border border-borde bg-white p-4">
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-medium text-gris-texto">{client.nombre}</div>
                <div className="text-sm text-gris-suave">
                  {client.telefono} · {client.email}
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => {
                    setEditing(client);
                    setFormOpen(true);
                  }}
                  className="rounded-md border border-borde px-2.5 py-1 text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
                >
                  ✏ Editar
                </button>
                <button
                  onClick={() => handleDelete(client)}
                  className="rounded-md border border-borde px-2.5 py-1 text-sm text-gris-suave transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                >
                  🗑
                </button>
              </div>
            </div>
            {client.notas && (
              <p className="rounded-md bg-crema px-3 py-2 text-base text-gris-texto">
                {client.notas}
              </p>
            )}
          </div>
        ))}
        {clients.length === 0 && (
          <p className="rounded-xl border border-borde bg-white py-8 text-center text-base text-gris-suave">
            Aún no tienes clientes registrados.
          </p>
        )}
      </div>
    </div>
  );
}
