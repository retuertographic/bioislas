import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { isPending, site } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import { ContactForm } from "@/components/site/ContactForm";
import { EmailLink, PhoneLink } from "@/components/site/ContactBits";
import { JsonLd, PageIntro } from "@/components/site/Sections";
import { ShareButtons } from "@/components/site/ShareButtons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contacto · Bioislas Gourmet",
  description:
    "Contacta con Bioislas Gourmet: comercial para nuevos clientes y condiciones, logística para pedidos y entregas. Proveedor de la alta cocina en Canarias.",
  path: "/contacto/",
});

export default function ContactPage() {
  const { comercial, logistica } = site.contacts;
  const fullAddress = `${site.address.street}, ${site.address.postalCode} ${site.address.locality}, ${site.region}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  const addressReady = !isPending(site.address.street);

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <PageIntro
        crumbs={[
          { name: "Inicio", href: "/" },
          { name: "Contacto", href: "/contacto/" },
        ]}
        eyebrow="Contacto"
        title={<em>Hablemos</em>}
      >
        <p>Cuéntanos qué necesita tu cocina y te respondemos lo antes posible.</p>
        <ShareButtons className="mt-8" size="sm" path="/contacto/" text="Contacta con Bioislas Gourmet, proveedor de la alta cocina en Canarias." />
      </PageIntro>

      {/* Dos vías */}
      <section id="vias" className="py-16 md:py-20" aria-labelledby="vias-title">
        <div className="container-site">
          <h2 id="vias-title" className="sr-only">
            Vías de contacto
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {[comercial, logistica].map((c) => (
              <li key={c.label} className="rounded-[2rem] border border-mist p-8 md:p-10">
                <h3 className="text-sm font-extrabold tracking-[0.16em] text-leaf uppercase">{c.label}</h3>
                <p className="mt-3 text-lg text-ink">{c.description}</p>
                <ul className="mt-6 space-y-3 text-[1.02rem] font-semibold text-ink">
                  <li>
                    <PhoneLink channel={c} linkClassName="hover:text-leaf underline-offset-4 hover:underline" />
                  </li>
                  <li>
                    <EmailLink channel={c} linkClassName="hover:text-leaf underline-offset-4 hover:underline" />
                  </li>
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Formulario general + mapa y horario */}
      <section className="bg-paper py-16 md:py-24" aria-labelledby="formulario-title">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div id="formulario" className="rounded-[2rem] bg-white p-6 sm:p-10">
            <h2 id="formulario-title" className="headline text-3xl">
              Cuéntanos qué necesitas
            </h2>
            <ContactForm className="mt-8" />
          </div>
          <aside aria-labelledby="donde-title" className="space-y-6">
            <h2 id="donde-title" className="headline text-2xl">
              Dónde estamos
            </h2>
            <ul className="space-y-4 text-[1.02rem]">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-leaf" />
                <span>
                  <strong className="font-semibold text-ink">{site.name}</strong>
                  <br />
                  {fullAddress}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-leaf" />
                <span>{site.hours}</span>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-leaf" />
                <a href={`tel:${logistica.tel}`} className="underline-offset-4 hover:text-leaf hover:underline">
                  {logistica.phoneDisplay}
                </a>
              </li>
            </ul>
            {/* Mapa sin cookies de terceros: se abre en Google Maps bajo demanda */}
            <div className="relative overflow-hidden rounded-[2rem] bg-mist">
              <svg viewBox="0 0 400 260" aria-hidden="true" className="block w-full text-white">
                <rect width="400" height="260" fill="#e1e7da" />
                <path d="M0 180 C80 150 140 210 220 170 S340 120 400 140" stroke="currentColor" strokeWidth="14" fill="none" />
                <path d="M120 0 L160 260 M290 0 L250 260 M0 70 H400" stroke="currentColor" strokeWidth="8" opacity="0.8" />
                <circle cx="205" cy="118" r="34" fill="#71d817" opacity="0.25" />
                <path d="M205 82c-15 0-27 12-27 27 0 20 27 45 27 45s27-25 27-45c0-15-12-27-27-27Zm0 37a10 10 0 1 1 0-20 10 10 0 0 1 0 20Z" fill="#474945" />
              </svg>
              <div className="p-5">
                {addressReady ? (
                  <a href={mapsUrl} target="_blank" rel="noopener" className="btn btn-dark w-full">
                    Ver en Google Maps<span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                ) : (
                  <p className="text-center text-sm font-semibold text-carbon">
                    El mapa se activará al confirmar la dirección.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
