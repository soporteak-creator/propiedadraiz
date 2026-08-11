import { Scale, FileSearch, FileSignature, Handshake } from "lucide-react";

const CARDS = [
  {
    icon: Scale,
    title: "Revisión de contratos",
    text: "Nuestros abogados revisan y redactan cada cláusula para protegerte ante cualquier contingencia legal.",
  },
  {
    icon: FileSearch,
    title: "Estudio de títulos",
    text: "Verificamos el historial legal de la propiedad: hipotecas, gravámenes, prohibiciones y dominio vigente.",
  },
  {
    icon: FileSignature,
    title: "Promesas y escrituras",
    text: "Redacción de promesas de compraventa y gestión ante notaría y Conservador de Bienes Raíces.",
  },
  {
    icon: Handshake,
    title: "Asesoría en arriendo",
    text: "Contratos de arrendamiento sólidos que resguardan a propietarios e inquilinos con plena validez legal.",
  },
];

export default function LegalSection() {
  return (
    <section id="legal" className="scroll-mt-[68px] bg-verde px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-4 text-[13px] uppercase tracking-[.18em] text-dorado-claro">
          Respaldo profesional
        </div>
        <h2 className="mb-4 font-serif text-[25px] leading-tight sm:text-[38px]">
          Cada operación, con{" "}
          <em className="text-dorado-claro not-italic">asesoría legal garantizada</em>
        </h2>
        <p className="mb-10 max-w-xl text-base text-white/75">
          Contamos con abogados especializados en derecho inmobiliario que te acompañan en cada
          etapa del proceso, protegiendo tus intereses desde la primera visita hasta la firma del
          contrato.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[10px] border border-white/[.13] bg-white/[.07] p-5"
            >
              <card.icon className="mb-3 h-9 w-9 text-dorado-claro" strokeWidth={1.5} />
              <h3 className="mb-2 text-base font-semibold text-dorado-claro">{card.title}</h3>
              <p className="text-sm leading-relaxed text-white/65">{card.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-dorado/15 px-5 py-3">
          <span>✅</span>
          <span className="text-[15px] text-white">
            Propiedad Raíz cuenta con abogados especializados en cada operación — sin costo
            adicional para nuestros clientes
          </span>
        </div>
      </div>
    </section>
  );
}
