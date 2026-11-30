import Link from "next/link";
import { ChevronRight, ConciergeBell, Handshake, Leaf } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PhoneLink } from "./ContactBits";
import { cn } from "@/lib/utils";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Migas de pan" className="text-sm">
        <ol className="flex flex-wrap items-center gap-1 text-muted">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5" />}
                {last ? (
                  <span aria-current="page" className="font-semibold text-ink">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="underline-offset-4 hover:text-ink hover:underline">
                    {c.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${site.url}${c.href}`,
          })),
        }}
      />
    </>
  );
}

/** Cabecera de página interior, sobria y con mucho aire. */
export function PageIntro({
  eyebrow,
  title,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <LeafDecor className="pointer-events-none absolute -top-10 -right-10 w-64 text-brand-soft opacity-60 md:w-80" />
      <div className="container-site relative py-14 md:py-20">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="headline mt-4 max-w-3xl text-[2.1rem] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-carbon">{children}</div>}
      </div>
    </section>
  );
}

/** Rama de hojas lineal (motivo decorativo de los diseños aceptados). */
export function LeafDecor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M20 190 C70 140 110 90 185 15" />
      <path d="M60 148c-18-6-30-22-30-40 20 2 34 18 30 40Z" />
      <path d="M60 148c4-20 20-32 40-30-2 20-20 32-40 30Z" />
      <path d="M95 108c-16-8-25-25-22-42 19 4 30 22 22 42Z" />
      <path d="M95 108c6-19 23-28 42-24-4 19-23 29-42 24Z" />
      <path d="M128 72c-14-9-20-26-15-42 18 6 26 25 15 42Z" />
      <path d="M128 72c8-17 26-24 43-18-6 18-26 25-43 18Z" />
    </svg>
  );
}

const pillarIcons = { leaf: Leaf, bell: ConciergeBell, hand: Handshake };

/** Los tres pilares en círculos (como los servicios de la web de referencia). */
export function Pillars({
  items,
  headingLevel = "h3",
}: {
  items: { icon: keyof typeof pillarIcons; title: string; text: string }[];
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
      {items.map((p) => {
        const Icon = pillarIcons[p.icon];
        return (
          <li key={p.title} className="text-center">
            <span className="mx-auto flex size-24 items-center justify-center rounded-full bg-mist/70 text-leaf ring-1 ring-brand-soft">
              <Icon aria-hidden="true" className="size-10" strokeWidth={1.5} />
            </span>
            <H className="mt-5 text-sm font-extrabold tracking-[0.14em] text-ink uppercase">{p.title}</H>
            <p className="mx-auto mt-3 max-w-[17rem] text-[0.97rem]">{p.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

/** Banda final de llamada a la acción (franja oscura de los diseños aceptados). */
export function CtaBand({
  title,
  text,
  buttonLabel = "Pedir información",
  href = "/contacto/#formulario",
  showPhone = true,
}: {
  title: string;
  text: string;
  buttonLabel?: string;
  href?: string;
  showPhone?: boolean;
}) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="cta-title">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[2rem] bg-carbon px-6 py-12 text-white sm:px-12 md:flex md:items-center md:justify-between md:gap-10 md:px-16 md:py-14">
          <LeafDecor className="pointer-events-none absolute -bottom-12 -left-8 w-56 text-white/10" />
          <div className="relative max-w-xl">
            <h2 id="cta-title" className="headline text-3xl text-white md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-mist">{text}</p>
          </div>
          <div className="relative mt-8 flex flex-col items-start gap-4 md:mt-0 md:items-end">
            <Link href={href} className="btn btn-primary">
              {buttonLabel}
            </Link>
            {showPhone && (
              <PhoneLink
                channel={site.contacts.comercial}
                className="text-base font-semibold text-brand-soft"
                linkClassName="hover:underline underline-offset-4"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  id,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow && <p className={cn("eyebrow", center && "justify-center")}>{eyebrow}</p>}
      <h2 id={id} className="headline mt-3 text-[1.9rem] sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg">{text}</p>}
    </div>
  );
}
