import type { ReactNode } from "react";
import { PageIntro } from "./Sections";

export function LegalPage({
  title,
  slug,
  updated,
  children,
}: {
  title: string;
  slug: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: "Inicio", href: "/" },
          { name: title, href: `/${slug}/` },
        ]}
        eyebrow="Información legal"
        title={title}
      >
        <p className="text-base text-muted">Última actualización: {updated}</p>
      </PageIntro>
      <div className="container-site py-14 md:py-20">
        <div className="prose-legal max-w-3xl text-[1.02rem]">{children}</div>
      </div>
    </>
  );
}

/** Tabla con desplazamiento horizontal accesible en pantallas estrechas. */
export function TableWrap({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="mb-4 overflow-x-auto rounded-lg">
      {children}
    </div>
  );
}
