"use client";

import { Download } from "lucide-react";
import { track } from "@/lib/analytics";
import { withBase } from "@/lib/base";
import type { Provider } from "@/lib/providers";
import { cn } from "@/lib/utils";

/** Botón para descargar el catálogo oficial de una casa en PDF. */
export function CatalogDownload({ provider, className }: { provider: Provider; className?: string }) {
  const { file, pages, sizeMb } = provider.catalog;
  return (
    <a
      href={withBase(file)}
      download
      type="application/pdf"
      className={cn("btn", className)}
      onClick={() => track("catalog_download", { provider: provider.name })}
    >
      <Download aria-hidden="true" className="size-4" />
      Descargar catálogo
      <span className="text-xs font-semibold opacity-80">(PDF, {sizeMb} MB)</span>
      <span className="sr-only">
        {" "}
        de {provider.name}, {pages} páginas
      </span>
    </a>
  );
}
