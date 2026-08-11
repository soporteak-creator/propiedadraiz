"use client";

import { useState } from "react";
import { submitLead } from "@/lib/leads";

export default function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [honeypot, setHoneypot] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    await submitLead({
      propertyId: "general",
      propertyTitle: "Consulta general",
      nombre,
      telefono,
      email,
      mensaje,
    });
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="mx-auto max-w-[720px] rounded-xl border border-verde-claro/40 bg-white p-10 text-center">
        <p className="mb-2 text-xl text-verde">✅ Consulta enviada correctamente.</p>
        <p className="text-base text-gris-suave">
          El equipo de Propiedad Raíz te contactará a la brevedad.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-[720px] flex-col gap-4 rounded-xl border border-verde-claro/40 bg-white p-10 text-left"
    >
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Nombre completo
          </span>
          <input
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre"
            className="rounded-md border border-verde-claro/35 px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
            Teléfono / WhatsApp
          </span>
          <input
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="+56 9 XXXX XXXX"
            className="rounded-md border border-verde-claro/35 px-3 py-2 text-base outline-none focus:border-verde"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1">
        <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Email</span>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@ejemplo.cl"
          className="rounded-md border border-verde-claro/35 px-3 py-2 text-base outline-none focus:border-verde"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">Mensaje</span>
        <textarea
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Cuéntanos qué tipo de propiedad estás buscando…"
          className="min-h-[80px] resize-y rounded-md border border-verde-claro/35 px-3 py-2 text-base outline-none focus:border-verde"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-full rounded-md bg-verde py-2.5 text-base font-semibold text-white transition hover:bg-verde-med disabled:opacity-60"
      >
        {status === "sending" ? "Enviando…" : "Enviar consulta"}
      </button>
    </form>
  );
}
