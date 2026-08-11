"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { requestPasswordReset } from "@/lib/admin-users";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Correo o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      setError("Escribe tu email arriba y luego toca \"¿Olvidaste tu contraseña?\".");
      return;
    }
    setError("");
    setResetLoading(true);
    try {
      await requestPasswordReset(email.trim());
      setResetSent(true);
    } catch {
      setError("No pudimos enviar el correo. Verifica el email e intenta de nuevo.");
    } finally {
      setResetLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-sm flex-col justify-center px-4 py-16">
      <h1 className="mb-1 font-serif text-3xl text-verde">Panel de Administración</h1>
      <p className="mb-6 text-base text-gris-suave">Ingresa con tu cuenta de corredor.</p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Contraseña
          </span>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {resetSent && (
          <p className="text-sm text-verde">
            ✅ Te enviamos un correo a {email} para que definas una contraseña nueva.
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-md bg-verde py-2.5 text-base font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
        >
          {loading ? "Ingresando…" : "Ingresar"}
        </button>
        <button
          type="button"
          onClick={handleForgotPassword}
          disabled={resetLoading}
          className="text-sm text-gris-suave underline-offset-2 transition hover:text-verde hover:underline disabled:opacity-60"
        >
          {resetLoading ? "Enviando…" : "¿Olvidaste tu contraseña?"}
        </button>
      </form>
    </div>
  );
}
