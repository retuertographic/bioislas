import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.22 8.22 0 1 1 6.95 3.85Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43l-.75-1.8c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

/**
 * Botones fijos de conversión: llamada y WhatsApp (documento SEO y conversión).
 * Mientras los números estén pendientes, llevan a las vías de contacto.
 */
export function FloatingActions() {
  const tel = site.contacts.comercial.tel;
  const btn =
    "flex size-14 items-center justify-center rounded-full shadow-[0_10px_30px_-10px_rgba(43,45,41,0.6)] transition-transform hover:-translate-y-0.5";
  return (
    <aside aria-label="Contacto rápido" className="fixed right-4 bottom-4 z-30 flex flex-col gap-3 print:hidden">
      {site.whatsapp ? (
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-[#1f7a43] text-white`}
          aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
        >
          <WhatsAppIcon />
        </a>
      ) : (
        <Link href="/contacto/#vias" className={`${btn} bg-[#1f7a43] text-white`} aria-label="WhatsApp: ver vías de contacto">
          <WhatsAppIcon />
        </Link>
      )}
      {tel ? (
        <a href={`tel:${tel}`} className={`${btn} bg-brand text-brand-ink`} aria-label="Llamar al departamento comercial">
          <Phone aria-hidden="true" />
        </a>
      ) : (
        <Link href="/contacto/#vias" className={`${btn} bg-brand text-brand-ink`} aria-label="Llamar: ver teléfonos de contacto">
          <Phone aria-hidden="true" />
        </Link>
      )}
    </aside>
  );
}
