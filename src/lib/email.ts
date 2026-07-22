import emailjs from "@emailjs/browser";
import type { LeadInput } from "./leads";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export async function sendLeadEmail(input: LeadInput): Promise<void> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) return;

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      property_title: input.propertyTitle,
      nombre: input.nombre,
      telefono: input.telefono,
      email: input.email,
      mensaje: input.mensaje,
    },
    { publicKey: PUBLIC_KEY },
  );
}
