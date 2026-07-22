"use client";

import { useState } from "react";
import type { Property } from "@/types/property";
import { submitLead } from "@/lib/leads";
import { formatPropertyPrecio } from "@/lib/format-precio";

export default function ContactModal({
  property,
  onClose,
}: {
  property: Property | null;
  onClose: () => void;
}) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [honeypot, setHoneypot] = useState("");

  if (!property) return null;

  function reset() {
    setNombre("");
    setTelefono("");
    setEmail("");
    setMensaje("");
    setStatus("idle");
    setHoneypot("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!property) return;
    if (honeypot) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    await submitLead({
      propertyId: property.id,
      propertyTitle: property.titulo,
      nombre,
      telefono,
      email,
      mensaje,
    });
    setStatus("sent");
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/55 p-4"
      onClick={() => {
        onClose();
        reset();
      }}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[380px] overflow-y-auto rounded-2xl bg-white p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            onClose();
            reset();
          }}
          className="absolute right-3.5 top-3 text-2xl leading-none text-gris-suave"
          aria-label="Cerrar"
        >
          ✕
        </button>

        {status === "sent" ? (
          <div className="py-4 text-center">
            <p className="mb-2 text-xl text-verde">✅ Consulta enviada correctamente.</p>
            <p className="text-base text-gris-suave">
              El equipo de Propiedad Raíz te contactará a la brevedad.
            </p>
          </div>
        ) : (
          <>
            <h3 className="text-xl text-verde">Consultar: {property.titulo}</h3>
            <p className="mb-5 text-sm text-gris-suave">
              {formatPropertyPrecio(property)} · {property.comuna}
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />
              <label className="flex flex-col gap-1">
                <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
                  Nombre completo
                </span>
                <input
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre"
                  className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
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
                  className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@ejemplo.cl"
                  className="rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[13px] uppercase tracking-[.05em] text-gris-suave">
                  Mensaje
                </span>
                <textarea
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="¿Cuándo podría visitar la propiedad?"
                  className="min-h-[70px] resize-y rounded-md border border-borde px-3 py-2 text-base outline-none focus:border-verde"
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
          </>
        )}
      </div>
    </div>
  );
}
