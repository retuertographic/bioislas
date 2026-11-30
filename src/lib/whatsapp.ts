import { site } from "./site";

/**
 * Enlace de WhatsApp (wa.me) con el mensaje ya escrito.
 * Con número configurado abre el chat de Bioislas; sin número, WhatsApp
 * deja elegir el contacto (útil mientras el número está pendiente).
 */
export function whatsappUrl(text: string): string {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
