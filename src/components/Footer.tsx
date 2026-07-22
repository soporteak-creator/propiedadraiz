import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-verde px-8 py-8 text-center text-sm text-white/60">
      <Image
        src="/logo-raiz.png"
        alt="Propiedad Raíz"
        width={96}
        height={96}
        className="mx-auto mb-2 h-24 w-24 object-contain"
      />
      <div className="font-serif text-2xl text-dorado-claro">
        PROPIEDAD <span className="text-white">RAÍZ</span>
      </div>
      <div className="mb-4 text-[13px] uppercase tracking-[.1em] opacity-50">
        Conectamos espacios, creamos hogares
      </div>
      <p>© {new Date().getFullYear()} Propiedad Raíz · Agente Inmobiliario · Chile</p>
      <p className="mt-3 text-xs opacity-40">
        Este sitio fue desarrollado por{" "}
        <a
          href="https://tresquince.cl"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:underline"
        >
          tresquince.cl
        </a>
      </p>
    </footer>
  );
}
