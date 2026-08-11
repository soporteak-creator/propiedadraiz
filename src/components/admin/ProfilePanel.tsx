"use client";

import { useState } from "react";
import type { AdminUser } from "@/types/admin-user";

const ROLE_LABEL: Record<string, string> = {
  admin: "Administrador",
  agente: "Agente",
};

export default function ProfilePanel({
  currentUser,
  onUpdateNombre,
  onRequestPasswordReset,
}: {
  currentUser: AdminUser;
  onUpdateNombre: (nombre: string) => Promise<void>;
  onRequestPasswordReset: () => Promise<void>;
}) {
  const [nombre, setNombre] = useState(currentUser.nombre);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onUpdateNombre(nombre.trim());
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function handlePasswordReset() {
    setSendingReset(true);
    await onRequestPasswordReset();
    setSendingReset(false);
    setResetSent(true);
    setTimeout(() => setResetSent(false), 4000);
  }

  return (
    <div className="flex max-w-md flex-col gap-6">
      <div className="rounded-xl border border-borde bg-white p-6">
        <h3 className="mb-4 text-lg text-verde">Mi perfil</h3>
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Email</span>
            <input
              disabled
              value={currentUser.email}
              className="rounded-md border border-borde bg-crema px-3 py-2 text-base text-gris-suave outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Rol</span>
            <input
              disabled
              value={ROLE_LABEL[currentUser.role] ?? currentUser.role}
              className="rounded-md border border-borde bg-crema px-3 py-2 text-base text-gris-suave outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
              Nombre
            </span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
          </label>
          <button
            type="submit"
            disabled={saving}
            className="mt-2 rounded-md bg-verde px-5 py-2 text-sm font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
          >
            {saving ? "Guardando…" : saved ? "✅ Guardado" : "Guardar cambios"}
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-borde bg-white p-6">
        <h3 className="mb-2 text-lg text-verde">Contraseña</h3>
        <p className="mb-4 text-sm text-gris-suave">
          Te enviaremos un correo a {currentUser.email} con un link para definir una contraseña
          nueva.
        </p>
        <button
          onClick={handlePasswordReset}
          disabled={sendingReset}
          className="rounded-md border border-borde px-4 py-2 text-sm text-gris-suave transition hover:border-verde hover:text-verde disabled:opacity-60"
        >
          {sendingReset ? "Enviando…" : resetSent ? "✅ Correo enviado" : "Cambiar contraseña"}
        </button>
      </div>
    </div>
  );
}
