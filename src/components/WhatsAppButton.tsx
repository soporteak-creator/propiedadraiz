import { whatsappLink } from "@/lib/contact-info";
import WhatsAppIcon from "./icons/WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-[250] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] transition hover:scale-105 hover:bg-[#20BD5C]"
    >
      <WhatsAppIcon className="h-9 w-9" />
    </a>
  );
}
