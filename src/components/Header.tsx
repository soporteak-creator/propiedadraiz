"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "/", label: "Propiedades" },
  { href: "/#legal", label: "Asesoría Legal" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-verde shadow-lg">
      <div className="flex h-[68px] items-center justify-between px-[46px] sm:px-[62px]">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo-raiz.png"
            alt="Propiedad Raíz"
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <div className="truncate text-lg text-white tracking-wide sm:text-xl">
              PROPIEDAD <span className="text-dorado-claro">RAÍZ</span>
            </div>
            <div className="hidden truncate text-[12px] uppercase tracking-[.12em] text-white/60 sm:block">
              Conectamos espacios, creamos hogares
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3.5 py-2 text-[15px] text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-md bg-dorado px-4 py-[7px] text-[15px] font-semibold text-verde transition hover:bg-dorado-claro"
          >
            ⚙ Panel
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-md text-white/90 transition hover:bg-white/10 md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-verde px-[46px] py-3 md:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-base text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-md bg-dorado px-3 py-2 text-center text-base font-semibold text-verde transition hover:bg-dorado-claro"
          >
            ⚙ Panel
          </Link>
        </nav>
      )}
    </header>
  );
}
