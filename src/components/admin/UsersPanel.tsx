"use client";

import { useState } from "react";
import type { AdminRole, AdminUser } from "@/types/admin-user";

const ROLE_LABEL: Record<AdminRole, string> = {
  admin: "Admin",
  agente: "Agente",
};

export default function UsersPanel({
  users,
  currentEmail,
  onAdd,
  onUpdateRole,
  onRemove,
}: {
  users: AdminUser[];
  currentEmail: string;
  onAdd: (email: string, role: AdminRole, nombre: string) => Promise<{ inviteSent: boolean }>;
  onUpdateRole: (email: string, role: AdminRole) => Promise<void>;
  onRemove: (email: string) => Promise<void>;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [role, setRole] = useState<AdminRole>("agente");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setError("Por favor completa el email.");
      return;
    }
    setError("");
    setSaving(true);
    const result = await onAdd(email.trim().toLowerCase(), role, nombre.trim());
    setSaving(false);
    setFormOpen(false);
    setNotice(
      result.inviteSent
        ? `✅ Se agregó a ${email.trim()} y se le envió un correo para que cree su contraseña.`
        : `⚠️ Se agregó a ${email.trim()}, pero no se pudo enviar el correo de invitación. Puedes crear su cuenta manualmente en Firebase Authentication.`
    );
    setEmail("");
    setNombre("");
    setRole("agente");
  }

  async function handleRemove(user: AdminUser) {
    if (user.email === currentEmail) return;
    if (confirm(`¿Quitar acceso a ${user.email}?`)) {
      await onRemove(user.email);
    }
  }

  return (
    <div>
      {notice && (
        <div className="mb-4 rounded-md border border-dorado/40 bg-dorado/10 px-4 py-2.5 text-xs text-verde">
          {notice}
        </div>
      )}

      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setFormOpen((v) => !v)}
          className="rounded-md bg-verde px-4 py-2 text-sm font-semibold text-white transition hover:bg-verde-med"
        >
          + Nuevo usuario
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 grid grid-cols-1 gap-3 rounded-xl border border-borde bg-white p-6 sm:grid-cols-2"
        >
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="persona@ejemplo.cl"
              className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Nombre</span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre completo"
              className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Rol</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as AdminRole)}
              className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
            >
              <option value="agente">Agente (propiedades y leads)</option>
              <option value="admin">Admin (acceso total)</option>
            </select>
          </label>

          {error && <p className="col-span-full text-sm text-red-600">{error}</p>}

          <div className="col-span-full flex gap-2.5">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-verde px-5 py-2 text-sm font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
            >
              {saving ? "Guardando…" : "Guardar usuario"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-md border border-borde px-4 py-2 text-sm text-gris-suave transition hover:bg-crema"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-3">
        {users.map((user) => (
          <div key={user.email} className="rounded-xl border border-borde bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-medium text-gris-texto">
                  {user.nombre || user.email}
                  {user.email === currentEmail && (
                    <span className="ml-2 text-xs text-gris-suave">(tú)</span>
                  )}
                </div>
                <div className="text-xs text-gris-suave">{user.email}</div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={user.role}
                  disabled={user.email === currentEmail}
                  onChange={(e) => onUpdateRole(user.email, e.target.value as AdminRole)}
                  className="rounded-md border border-borde px-2 py-1 text-sm outline-none focus:border-verde disabled:opacity-50"
                >
                  <option value="agente">{ROLE_LABEL.agente}</option>
                  <option value="admin">{ROLE_LABEL.admin}</option>
                </select>
                <button
                  onClick={() => handleRemove(user)}
                  disabled={user.email === currentEmail}
                  className="rounded-md border border-borde px-2.5 py-1 text-xs text-gris-suave transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                >
                  🗑
                </button>
              </div>
            </div>
          </div>
        ))}
        {users.length === 0 && (
          <p className="rounded-xl border border-borde bg-white py-8 text-center text-sm text-gris-suave">
            Aún no hay usuarios registrados.
          </p>
        )}
      </div>
    </div>
  );
}
