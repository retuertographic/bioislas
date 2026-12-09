import type { Metadata } from "next";
import { Search, Snowflake, Truck, Users } from "lucide-react";
import { CtaBand, PageIntro, SectionHeading } from "@/components/site/Sections";
import { withBase } from "@/lib/base";
import { ShareButtons } from "@/components/site/ShareButtons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sobre nosotros · Bioislas Gourmet, desde 2009",
  description:
    "Proveedor de la alta cocina en Canarias desde 2009. Cómo seleccionamos cada casa y cómo servimos: fresco, ultracongelado y cadena de frío de principio a fin.",
  path: "/sobre-nosotros/",
  image: "/img/og/sobre-nosotros.jpg",
  imageAlt: "Cocinero abriendo un carpaccio de marisco en una cocina profesional",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: "Inicio", href: "/" },
          { name: "Sobre nosotros", href: "/sobre-nosotros/" },
        ]}
        eyebrow="Sobre nosotros"
        title={
          <>
            Desde 2009, el proveedor <em>con el que puedes contar</em>
          </>
        }
      >
        <p>
          Desde 2009, en Bioislas Gourmet nos esforzamos en seleccionar productos de alta calidad para los
          profesionales de la cocina en Canarias.
        </p>
        <ShareButtons className="mt-8" size="sm" path="/sobre-nosotros/" text="Bioislas Gourmet: desde 2009, el proveedor de la alta cocina en Canarias." />
      </PageIntro>

      {/* Nuestra historia */}
      <section className="py-20 md:py-28" aria-labelledby="historia-title">
        <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading eyebrow="Nuestra historia" id="historia-title" title="Sabemos que detrás de cada plato hay mucho trabajo" />
            <div className="mt-6 space-y-4 text-lg">
              <p>
                Y que disponer del producto adecuado en el momento necesario marca la diferencia. Por eso, para
                nosotros, el servicio es tan importante como la calidad de lo que ofrecemos.
              </p>
              <p>Trabajamos cada día para ser el proveedor de confianza con el que puedas contar.</p>
            </div>
          </div>
          <div className="relative">
            <span aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-brand-soft" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBase("/img/nosotros-cocina.webp")}
              alt="Cocinero abriendo un carpaccio de marisco en una cocina profesional"
              width={747}
              height={1086}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Cómo seleccionamos · Servicio */}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="criterio-title">
        <div className="container-site">
          <h2 id="criterio-title" className="sr-only">
            Criterio y servicio
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] bg-white p-8 md:p-12">
              <span className="flex size-16 items-center justify-center rounded-full bg-mist text-leaf">
                <Search aria-hidden="true" className="size-7" />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-[0.06em] uppercase">Cómo seleccionamos</h3>
              <p className="mt-4 text-[1.02rem]">
                Antes de incorporar una casa o proveedor, la conocemos: su origen, su forma de trabajar y la
                constancia de su producto. Solo entra lo que serviríamos en nuestra propia mesa.
              </p>
            </article>
            <article className="rounded-[2rem] bg-white p-8 md:p-12">
              <span className="flex size-16 items-center justify-center rounded-full bg-mist text-leaf">
                <Snowflake aria-hidden="true" className="size-7" />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-[0.06em] uppercase">Nuestro servicio</h3>
              <p className="mt-4 text-[1.02rem]">
                Fresco cuando el producto lo pide, ultracongelado cuando es la mejor forma de conservarlo. Cuidamos
                la cadena de frío de principio a fin para que llegue a tu cocina tal y como salió de origen.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Equipo e instalaciones */}
      <section className="py-20 md:py-28" aria-labelledby="equipo-title">
        <div className="container-site">
          <SectionHeading
            center
            eyebrow="Equipo e instalaciones"
            id="equipo-title"
            title="Personas y logística a tu servicio"
            text="El producto adecuado en el momento necesario: un equipo que conoce la cocina profesional y una logística preparada para fresco y ultracongelado."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {[
              { icon: Users, label: "Nuestro equipo", note: "Foto del equipo (pendiente de sesión fotográfica)" },
              { icon: Truck, label: "Instalaciones y reparto", note: "Foto de instalaciones (pendiente de sesión fotográfica)" },
            ].map(({ icon: Icon, label, note }) => (
              <li key={label}>
                <figure className="overflow-hidden rounded-[2rem] bg-paper">
                  <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-mist to-paper">
                    <Icon aria-hidden="true" className="size-14 text-leaf" strokeWidth={1.3} />
                  </div>
                  <figcaption className="px-6 py-5">
                    <span className="block font-bold text-ink">{label}</span>
                    <span className="text-sm text-muted">{note}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="¿Hablamos?"
        text="Cuéntanos qué necesita tu cocina y te respondemos lo antes posible."
        buttonLabel="Contactar"
        href="/contacto/"
      />
    </>
  );
}
