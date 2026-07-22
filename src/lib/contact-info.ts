export const WHATSAPP_NUMBER = "56965093309";
export const WHATSAPP_DISPLAY = "+56 9 6509 3309";

export function whatsappLink(message = "Hola, me gustaría más información sobre una propiedad.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
