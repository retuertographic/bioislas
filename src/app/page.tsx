import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { providers } from "@/lib/providers";
import { site } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import { ProviderGrid } from "@/components/site/Providers";
import { ContactForm } from "@/components/site/ContactForm";
import { EmailLink, PhoneLink } from "@/components/site/ContactBits";
import { JsonLd, LeafDecor, Pillars, SectionHeading } from "@/components/site/Sections";
import { withBase } from "@/lib/base";
import { ShareButtons } from "@/components/site/ShareButtons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Bioislas Gourmet · Producto de alta gama en Canarias",
  description:
    "Proveedor gourmet para hostelería en Canarias desde 2009: atún rojo Balfegó, ostras Amélie, ibérico BEHER, wagyu japonés y más. Para chefs y hoteles 5★.",
  path: "/",
  image: "/img/og/bioislas.jpg",
  imageAlt: "Tartar de marisco sobre aguacate, plato de alta cocina",
});

const pillars = [
  {
    icon: "leaf" as const,
    title: "Selección",
    text: "Trabajamos con pocas casas y elegimos las mejores en lo suyo.",
  },
  {
    icon: "bell" as const,
    title: "Servicio",
    text: "El producto adecuado, cuando lo necesitas. Para nosotros el servicio es tan importante como la calidad.",
  },
  {
    icon: "hand" as const,
    title: "Confianza",
    text: "Desde 2009 al lado de los profesionales de la cocina en Canarias.",
  },
];

export default function HomePage() {
  const sea = providers.filter((p) => p.family === "mar");
  const land = providers.filter((p) => p.family === "tierra");
  return (
    <>
      <JsonLd data={organizationSchema()} />

      {/* 1 · Cabecera */}
      <section className="relative overflow-hidden bg-paper" aria-labelledby="hero-title">
        <LeafDecor className="pointer-events-none absolute top-6 left-[-3rem] hidden w-72 text-brand-soft opacity-50 lg:block" />
        <div className="grid items-center md:grid-cols-[1.05fr_1fr]">
          <div className="order-2 px-5 pt-10 pb-16 md:order-1 md:py-24 md:pr-10 md:pl-[max(2rem,calc((100vw-76rem)/2+2rem))]">
            <p className="eyebrow">Desde 2009 · Canarias</p>
            <h1 id="hero-title" className="headline mt-5 text-[2.35rem] sm:text-5xl xl:text-[3.6rem]">
              El producto adecuado, <em>en el momento necesario.</em>
            </h1>
            <span aria-hidden="true" className="mt-7 block h-1 w-20 rounded bg-brand" />
            <p className="mt-7 max-w-lg text-lg">
              Seleccionamos lo mejor del mar y de la tierra para los profesionales de la cocina en Canarias. Desde
              2009.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/proveedores/" className="btn btn-primary">
                Ver proveedores
              </Link>
              <Link href="/contacto/#formulario" className="btn btn-outline">
                Pedir información
              </Link>
            </div>
            <ShareButtons
              className="mt-8"
              size="sm"
              path="/"
              text="Bioislas Gourmet: atún rojo Balfegó, ostras Amélie, ibérico BEHER, wagyu y más para la alta cocina de Canarias."
            />
          </div>
          <div className="organic-photo order-1 md:order-2 md:py-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase("/img/inicio-cabecera.webp")}
              alt="Tartar de marisco sobre aguacate y hoja verde, con flores y perlas de aceite"
              width={870}
              height={866}
              fetchPriority="high"
              className="h-[340px] w-full object-cover sm:h-[420px] md:h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* 2 · Presentación breve */}
      <section className="py-20 md:py-28" aria-labelledby="presentacion-title">
        <div className="container-site">
          <SectionHeading
            center
            id="presentacion-title"
            eyebrow="Quiénes somos"
            title="Tu proveedor de confianza en Canarias"
            text="Detrás de cada plato hay mucho trabajo. Nosotros nos encargamos de que el producto esté a la altura: casas de referencia, seleccionadas una a una, y un servicio con el que puedes contar cada día."
          />
          <div className="mt-8 text-center">
            <Link href="/sobre-nosotros/" className="link-arrow">
              Conócenos <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 · Nuestros proveedores */}
      <section className="pb-20 md:pb-28" aria-labelledby="proveedores-title">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <SectionHeading eyebrow="Nuestros proveedores" id="proveedores-title" title="Seis casas. Ninguna por casualidad." />
            <dl className="grid gap-3 text-[0.95rem] md:justify-self-end">
              <div>
                <dt className="inline font-bold text-ink">Del mar: </dt>
                <dd className="inline">{sea.map((p) => p.name).join(", ")}.</dd>
              </div>
              <div>
                <dt className="inline font-bold text-ink">De la tierra: </dt>
                <dd className="inline">{land.map((p) => p.name).join(", ")}.</dd>
              </div>
            </dl>
          </div>
          <div className="mt-12">
            <ProviderGrid items={providers} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/proveedores/" className="btn btn-dark">
              Conocer a nuestros proveedores
            </Link>
          </div>
        </div>
      </section>

      {/* 4 · Por qué Bioislas */}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="porque-title">
        <div className="container-site">
          <SectionHeading center eyebrow="Por qué Bioislas" id="porque-title" title="Calidad y servicio, al mismo nivel" />
          <div className="mt-14">
            <Pillars items={pillars} />
          </div>
        </div>
      </section>

      {/* 5 · Para quién trabajamos */}
      <section className="py-20 md:py-28" aria-labelledby="clientes-title">
        <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <span aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-brand-soft" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase("/img/inicio-clientes.webp")}
              alt="Lámina de pescado blanco emplatada con encurtidos y salsas, en un plato de alta cocina"
              width={869}
              height={868}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover md:aspect-[5/6]"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Para quién trabajamos"
              id="clientes-title"
              title={
                <>
                  En las mejores <em>cocinas de Canarias</em>
                </>
              }
              text="Hoteles de cinco estrellas y restaurantes que no negocian con el producto."
            />
            <ul className="mt-8 grid gap-3 text-[0.97rem]">
              {["Chefs ejecutivos y jefes de cocina", "F&B managers", "Departamentos de compras de hoteles 5★"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                  {t}
                </li>
              ))}
            </ul>
            {/* Logos de clientes: añadir aquí cuando los autoricen. */}
          </div>
        </div>
      </section>

      {/* 6 · CTA final con formulario corto y teléfono */}
      <section className="bg-carbon py-20 text-white md:py-28" aria-labelledby="carta-title">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow !text-brand-soft">Pedir información</p>
            <h2 id="carta-title" className="headline mt-3 text-4xl text-white sm:text-5xl">
              ¿Lo quieres en tu carta?
            </h2>
            <p className="mt-5 max-w-md text-lg text-mist">
              Cuéntanos qué necesitas y te respondemos con información y condiciones.
            </p>
            <ul className="mt-8 space-y-3 text-lg font-semibold text-brand-soft">
              <li>
                <PhoneLink channel={site.contacts.comercial} linkClassName="hover:underline underline-offset-4" />
              </li>
              <li className="text-base font-normal">
                <EmailLink channel={site.contacts.comercial} linkClassName="hover:underline underline-offset-4" />
              </li>
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-6 text-carbon sm:p-10">
            <ContactForm compact submitLabel="Pedir información" />
          </div>
        </div>
      </section>
    </>
  );
}
