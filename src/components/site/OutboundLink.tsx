"use client";

import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Enlace a la web oficial de un proveedor: abre en pestaña nueva y registra
 * el clic como evento (dataLayer) para medirlo en la analítica, si se activa.
 */
export function OutboundLink({
  href,
  provider,
  className,
  children,
}: {
  href: string;
  provider: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "provider_outbound_click", provider, url: href });
      }}
    >
      {children}
      <ExternalLink aria-hidden="true" className="size-4" />
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}
