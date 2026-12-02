import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronDown, Snowflake } from "lucide-react";
import { commonFaqs, familyLabel, getProvider, providers } from "@/lib/providers";
import { site } from "@/lib/site";
import { ProductTile, ProviderGrid, ProviderLogo } from "@/components/site/Providers";
import { OutboundLink } from "@/components/site/OutboundLink";
import { CatalogDownload } from "@/components/site/CatalogDownload";
import { ContactForm } from "@/components/site/ContactForm";
import { cn } from "@/lib/utils";
import { Breadcrumbs, JsonLd, LeafDecor, SectionHeading } from "@/components/site/Sections";
import { withBase } from "@/lib/base";
import { ShareButtons } from "@/components/site/ShareButtons";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return providers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProvider(slug);
  if (!p) return {};
  return pageMeta({
    title: p.seoTitle,
    description: p.seoDescription,
    path: `/proveedores/${p.slug}/`,
    image: `/img/og/${p.slug}.jpg`,
    imageAlt: p.heroImage?.alt ?? p.name,
  });
}

export default async function ProviderPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProvider(slug);
  if (!p) notFound();
  const others = providers.filter((o) => o.slug !== p.slug);
  const faqs = [...p.faqs, ...commonFaqs(p)];
  const pageUrl = `${site.url}/proveedores/${p.slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      { "@type": "Brand", "@id": `${pageUrl}#marca`, name: p.name, url: p.url },
      ...p.products.map((prod) => ({
        "@type": "Product",
        name: `${prod.name} · ${p.name}`,
        brand: { "@id": `${pageUrl}#marca` },
        ...(prod.image ? { image: `${site.url}${prod.image.src}` } : {}),
        description: `${prod.name} de ${p.name}, distribuido en Canarias por ${site.name}.`,
      })),
    ],
  };

  return (
    <>
      {/* 1 · Cabecera: logo, frase y foto de producto */}
      <section className="relative overflow-hidden bg-paper" aria-labelledby="prov-title">
        <LeafDecor className="pointer-events-none absolute -top-10 -right-10 w-72 text-brand-soft opacity-60" />
        <div className="container-site relative grid items-center gap-10 py-12 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <Breadcrumbs
              items={[
                { name: "Inicio", href: "/" },
                { name: "Proveedores", href: "/proveedores/" },
                { name: p.name, href: `/proveedores/${p.slug}/` },
              ]}
            />
            <p className="eyebrow mt-8">{familyLabel[p.family]}</p>
            <h1 id="prov-title" className="headline mt-4 text-[2.1rem] sm:text-5xl">
              {p.name}. <em>{p.headline}</em>
            </h1>
            <p className="mt-4 text-lg font-semibold text-carbon">{p.localTitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#formulario" className="btn btn-primary">
                Pedir información de {p.name}
              </a>
              <OutboundLink href={p.url} provider={p.name} className="btn btn-outline">
                Visitar la web de {p.name}
              </OutboundLink>
              <CatalogDownload provider={p} className="btn-dark" />
            </div>
            <ShareButtons
              className="mt-8"
              size="sm"
              path={`/proveedores/${p.slug}/`}
              text={`${p.name}: ${p.tagline} En Canarias, con Bioislas Gourmet.`}
            />
          </div>
          {p.heroImage ? (
            <div className="relative mb-6 md:mb-0">
              <div className="overflow-hidden rounded-[2.5rem] rounded-tl-[7rem] bg-white shadow-[0_30px_60px_-30px_rgba(43,45,41,0.45)] ring-2 ring-brand-soft ring-offset-8 ring-offset-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBase(p.heroImage.src)}
                  alt={p.heroImage.alt}
                  width={p.heroImage.width}
                  height={p.heroImage.height}
                  fetchPriority="high"
                  className={cn(
                    "aspect-[4/3] w-full md:aspect-[5/4]",
                    p.heroImage.fit === "contain" ? "object-contain p-8" : "object-cover",
                  )}
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-3 flex h-24 max-w-[13rem] items-center justify-center rounded-2xl bg-white px-5 py-3 shadow-[0_16px_30px_-14px_rgba(43,45,41,0.5)] ring-2 ring-brand-soft sm:h-28 sm:max-w-[15rem] md:-left-8"
              >
                <ProviderLogo provider={p} className="h-full max-h-full w-auto max-w-full text-center text-xl" />
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div
                aria-hidden="true"
                className="flex aspect-square w-full max-w-[22rem] items-center justify-center rounded-full bg-white p-10 shadow-[0_30px_60px_-30px_rgba(43,45,41,0.35)] ring-2 ring-brand-soft ring-offset-8 ring-offset-paper"
              >
                <div className="flex flex-col items-center gap-3">
                  <ProviderLogo
                    provider={p}
                    className="max-h-60 max-w-full text-center text-[2.6rem] sm:text-[3rem]"
                  />
                  {p.logo && !p.logoShowsName && (
                    <span className="font-serif text-3xl font-semibold tracking-[0.04em] text-ink">{p.name}</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2 · Quiénes son · 3 · Por qué la elegimos */}
      <section className="py-20 md:py-24" aria-labelledby="quienes-title">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading eyebrow="Quiénes son" id="quienes-title" title={`La casa ${p.name}`} />
            <p className="mt-6 text-lg">{p.about}</p>
          </div>
          <div className="rounded-[2rem] bg-paper p-8 md:p-10">
            <h2 className="text-sm font-extrabold tracking-[0.16em] text-ink uppercase">Por qué la elegimos</h2>
            <ul className="mt-6 space-y-4">
              {p.reasons.map((r) => (
                <li key={r} className="flex gap-3 text-[1.02rem]">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-brand-ink">
                    <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4 · Productos destacados · 5 · Visitar la web */}
      <section className="pb-20 md:pb-24" aria-labelledby="productos-title">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Productos destacados" id="productos-title" title="Para tu carta" />
            <div className="flex flex-col items-start gap-4 md:items-end">
              <CatalogDownload provider={p} className="btn-primary" />
              <OutboundLink href={p.url} provider={p.name} className="link-arrow">
                Ver más en la web de {p.name}
              </OutboundLink>
            </div>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {p.products.map((prod) => (
              <li key={prod.name}>
                <ProductTile name={prod.name} icon={prod.icon} image={prod.image} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guía de cortes / productos (datos del catálogo) */}
      <section className="bg-paper py-20 md:py-24" aria-labelledby="guia-title">
        <div className="container-site">
          <SectionHeading eyebrow="Guía" id="guia-title" title={p.guide.title} />
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {p.guide.items.map((g) => (
              <div key={g.name} className="border-t border-brand-soft pt-5">
                <dt className="font-bold text-ink">{g.name}</dt>
                <dd className="mt-2 text-[0.98rem]">{g.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cómo lo servimos en Canarias + preguntas frecuentes */}
      <section className="py-20 md:py-24" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Servicio" id="servicio-title" title="Cómo lo servimos en Canarias" />
            <div className="mt-6 flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-mist text-leaf">
                <Snowflake aria-hidden="true" className="size-6" />
              </span>
              <p className="text-[1.02rem]">{p.service}</p>
            </div>
          </div>
          <div>
            <h2 id="faq-title" className="headline text-2xl sm:text-3xl">
              Preguntas frecuentes
            </h2>
            <div className="mt-6 divide-y divide-mist border-y border-mist">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-leaf transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 text-[0.98rem]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={schema} />

      {/* Compartir la casa */}
      <section className="pb-20 md:pb-24" aria-labelledby="compartir-title">
        <div className="container-site">
          <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-paper p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h2 id="compartir-title" className="headline text-2xl">
                Comparte {p.name} con tu equipo
              </h2>
              <p className="mt-2 text-[1.02rem]">Envía esta página a tu chef, a compras o a quien decide la carta.</p>
            </div>
            <ShareButtons
              label="Enviar por"
              path={`/proveedores/${p.slug}/`}
              text={`${p.name}: ${p.tagline} En Canarias, con Bioislas Gourmet.`}
            />
          </div>
        </div>
      </section>

      {/* 6 · Formulario con el proveedor ya indicado */}
      <section id="formulario" className="bg-carbon py-20 text-white md:py-24" aria-labelledby="form-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow !text-brand-soft">Pedir información</p>
            <h2 id="form-title" className="headline mt-3 text-3xl text-white sm:text-4xl">
              {p.formLead}
            </h2>
            <p className="mt-5 text-lg text-mist">Te respondemos con información y condiciones para tu cocina.</p>
          </div>
          <div className="rounded-[2rem] bg-white p-6 text-carbon sm:p-10">
            <ContactForm provider={p.name} submitLabel={`Pedir información de ${p.name}`} />
          </div>
        </div>
      </section>

      {/* 7 · Otros proveedores */}
      <section className="py-20 md:py-24" aria-labelledby="otros-title">
        <div className="container-site">
          <SectionHeading
            eyebrow="Otros proveedores"
            id="otros-title"
            title="Descubre el resto de casas"
            text="Las casas que seleccionamos para ti."
          />
          <div className="mt-10">
            <ProviderGrid items={others} columns={5} showFamily={false} />
          </div>
          <div className="mt-10 text-center">
            <Link href="/proveedores/" className="btn btn-dark">
              Ver todos los proveedores
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
