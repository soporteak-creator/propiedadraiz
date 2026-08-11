"use client";

import { useEffect, useRef, useState } from "react";
import type { Property } from "@/types/property";
import { formatPropertyPrecio } from "@/lib/format-precio";
import { SITE_URL } from "@/lib/site";
import { propertyUrlSegment } from "@/lib/slug";

export default function ShareButtons({ property }: { property: Property }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [instagramTip, setInstagramTip] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const url = `${SITE_URL}/propiedad/${propertyUrlSegment(property)}`;
  const message = `${property.titulo} — ${formatPropertyPrecio(property)} en ${property.comuna}`;

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  async function handleCopy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleInstagram() {
    await navigator.clipboard.writeText(url);
    setInstagramTip(true);
    setTimeout(() => setInstagramTip(false), 3000);
  }

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-md bg-verde px-4 py-2 text-sm font-semibold text-white transition hover:bg-verde-med"
      >
        📤 Compartir
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 w-60 rounded-md border border-borde bg-white p-2 shadow-lg">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
          >
            💬 WhatsApp
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
          >
            💼 LinkedIn
          </a>
          <button
            onClick={handleInstagram}
            title="Instagram no permite compartir un link directo: se copia para que lo pegues en tu historia o mensaje directo."
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
          >
            {instagramTip ? "✅ Copiado, pégalo en Instagram" : "📸 Instagram"}
          </button>
          <button
            onClick={handleCopy}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-gris-suave transition hover:bg-crema hover:text-verde"
          >
            {copied ? "✅ ¡Copiado!" : "🔗 Copiar link"}
          </button>
        </div>
      )}
    </div>
  );
}
