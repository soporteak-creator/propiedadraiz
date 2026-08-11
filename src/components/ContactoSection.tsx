import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact-info";
import WhatsAppIcon from "./icons/WhatsAppIcon";
import ContactForm from "./ContactForm";

const CARDS = [
  {
    icon: Phone,
    title: "Llámanos",
    text: WHATSAPP_DISPLAY,
    href: `tel:${WHATSAPP_DISPLAY.replace(/\s|X/g, "")}`,
  },
  {
    icon: WhatsAppIcon,
    title: "WhatsApp",
    text: "Respuesta en minutos",
    href: whatsappLink(),
  },
  {
    icon: Mail,
    title: "Email",
    text: "raizpropiedadesoporte@gmail.com",
    href: "mailto:raizpropiedadesoporte@gmail.com",
  },
];

export default function ContactoSection() {
  return (
    <section
      id="contacto"
      className="relative scroll-mt-[68px] overflow-hidden bg-crema px-4 py-16 text-center sm:px-8"
    >
      <Image
        src="/logo-raiz.png"
        alt=""
        width={420}
        height={420}
        className="pointer-events-none absolute -bottom-16 -left-16 w-[420px] opacity-[.05]"
      />
      <Image
        src="/logo-raiz.png"
        alt=""
        width={340}
        height={340}
        className="pointer-events-none absolute -right-14 -top-14 w-[340px] -scale-x-100 opacity-[.05]"
      />
      <div className="relative z-10">
        <h2 className="mb-2 font-serif text-[23px] text-verde sm:text-[34px]">
          ¿Listo para dar el siguiente paso?
        </h2>
        <p className="mb-8 text-base text-gris-suave">
          Conversemos sin compromiso — estamos para ayudarte.
        </p>
        <div className="mx-auto mb-10 grid max-w-[960px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
          {CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="rounded-[10px] border border-verde-claro/25 bg-verde-claro/12 p-5 text-center transition hover:border-verde"
            >
              <card.icon className="mx-auto mb-2.5 h-8 w-8 text-verde" strokeWidth={1.5} />
              <h4 className="mb-1 text-[15px] font-semibold text-verde">{card.title}</h4>
              <p className="text-sm text-gris-suave">{card.text}</p>
            </a>
          ))}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
