"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { withBase } from "@/lib/base";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/*
 * Botones para compartir sin scripts de terceros: son enlaces simples a cada
 * red, así que no instalan cookies ni necesitan consentimiento.
 * Instagram no permite compartir enlaces desde la web: en móvil aparece en el
 * menú nativo («Más»); en escritorio, su botón copia el enlace para pegarlo.
 */

const svg = (d: string) =>
  function Icon() {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[1.1rem] shrink-0" fill="currentColor">
        <path d={d} />
      </svg>
    );
  };

const IconWhatsApp = svg(
  "M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.22 8.22 0 1 1 6.95 3.85Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43l-.75-1.8c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.03 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z",
);
const IconX = svg(
  "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
);
const IconFacebook = svg(
  "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
);
const IconLinkedIn = svg(
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
);
const IconTelegram = svg(
  "M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0Zm5.88 8.2-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.4c-.16.16-.3.3-.6.3l.21-3.05 5.56-5.02c.24-.21-.05-.33-.38-.12l-6.87 4.32-2.96-.92c-.64-.2-.66-.64.14-.95l11.57-4.46c.53-.2 1 .13.84.92Z",
);
const IconInstagram = svg(
  "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
);

const noopSubscribe = () => () => {};

type Props = {
  /** Texto que acompaña al enlace (título de la página o frase). */
  text: string;
  /** Ruta de la página, p. ej. "/proveedores/balfego/". Por defecto, la actual. */
  path?: string;
  /** Rótulo visible delante de los botones. */
  label?: string;
  /** "light" sobre fondos claros, "dark" sobre fondos oscuros. */
  tone?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
};

export function ShareButtons({ text, path, label = "Compartir", tone = "light", size = "md", className }: Props) {
  // En el HTML estático se usa la URL definitiva; en el navegador, la real
  // (así funciona igual en la vista previa y en el dominio).
  const url = useSyncExternalStore(
    noopSubscribe,
    () => (path ? `${window.location.origin}${withBase(path)}` : window.location.href.split("#")[0]),
    () => `${site.url}${path ?? "/"}`,
  );
  const canNative = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator.share === "function",
    () => false,
  );
  const [copied, setCopied] = useState<"" | "link" | "instagram">("");

  const enc = encodeURIComponent;
  const links = [
    { id: "whatsapp", name: "WhatsApp", icon: <IconWhatsApp />, href: `https://wa.me/?text=${enc(`${text} ${url}`)}` },
    { id: "x", name: "X", icon: <IconX />, href: `https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}` },
    { id: "facebook", name: "Facebook", icon: <IconFacebook />, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { id: "linkedin", name: "LinkedIn", icon: <IconLinkedIn />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { id: "telegram", name: "Telegram", icon: <IconTelegram />, href: `https://t.me/share/url?url=${enc(url)}&text=${enc(text)}` },
  ];

  async function copy(kind: "link" | "instagram") {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copia este enlace:", url);
    }
    setCopied(kind);
    track("share", { network: kind === "instagram" ? "instagram" : "copiar_enlace", url });
    window.setTimeout(() => setCopied(""), 3500);
  }

  async function nativeShare(network = "nativo") {
    try {
      await navigator.share({ title: text, text, url });
      track("share", { network, url });
      return true;
    } catch {
      return false;
    }
  }

  const dark = tone === "dark";
  const btn = cn(
    "inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-offset-2",
    size === "sm" ? "size-10" : "size-11",
    dark
      ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-ink"
      : "bg-white text-ink ring-1 ring-mist hover:bg-carbon hover:text-white",
  );

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      <p className={cn("text-xs font-bold tracking-[0.16em] uppercase", dark ? "text-brand-soft" : "text-leaf")}>
        {label}
      </p>
      <ul className="flex flex-wrap items-center gap-2">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={btn}
              aria-label={`Compartir en ${l.name} (se abre en una pestaña nueva)`}
              title={`Compartir en ${l.name}`}
              onClick={() => track("share", { network: l.id, url })}
            >
              {l.icon}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={cn(btn, "cursor-pointer")}
            aria-label="Compartir en Instagram"
            title="Compartir en Instagram"
            onClick={async () => {
              if (!(canNative && (await nativeShare("instagram")))) await copy("instagram");
            }}
          >
            <IconInstagram />
          </button>
        </li>
        <li>
          <a
            href={`mailto:?subject=${enc(text)}&body=${enc(`${text}\n\n${url}`)}`}
            className={btn}
            aria-label="Compartir por correo electrónico"
            title="Compartir por correo"
            onClick={() => track("share", { network: "email", url })}
          >
            <Mail aria-hidden="true" className="size-[1.1rem]" />
          </a>
        </li>
        <li>
          <button type="button" className={cn(btn, "cursor-pointer")} aria-label="Copiar enlace" title="Copiar enlace" onClick={() => copy("link")}>
            {copied === "link" ? (
              <Check aria-hidden="true" className="size-[1.1rem]" />
            ) : (
              <Link2 aria-hidden="true" className="size-[1.1rem]" />
            )}
          </button>
        </li>
        {canNative && (
          <li>
            <button type="button" className={cn(btn, "cursor-pointer")} aria-label="Más opciones para compartir" title="Más opciones" onClick={() => nativeShare()}>
              <Share2 aria-hidden="true" className="size-[1.1rem]" />
            </button>
          </li>
        )}
      </ul>
      <p aria-live="polite" className={cn("w-full text-sm", dark ? "text-mist" : "text-muted", !copied && "sr-only")}>
        {copied === "link" && "Enlace copiado."}
        {copied === "instagram" && "Enlace copiado: pégalo en tu historia o en un mensaje de Instagram."}
      </p>
    </div>
  );
}
