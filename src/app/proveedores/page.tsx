import type { Metadata } from "next";
import { familyLabel, providers, type ProviderFamily } from "@/lib/providers";
import { ProviderGrid } from "@/components/site/Providers";
import { CtaBand, PageIntro } from "@/components/site/Sections";
import { ShareButtons } from "@/components/site/ShareButtons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Nuestros proveedores · Bioislas Gourmet",
  description:
    "Marisco, atún rojo e ibérico para hostelería: Balfegó, Premium Shellfish, Marufina, Amélie, BEHER e Iberdeli. Seis casas de referencia para la alta cocina de Canarias.",
  path: "/proveedores/",
  image: "/img/og/bioislas.jpg",
  imageAlt: "Plato de alta cocina con producto de las casas de Bioislas Gourmet",
});

const families: ProviderFamily[] = ["mar", "tierra"];

export default function ProvidersPage() {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: "Inicio", href: "/" },
          { name: "Proveedores", href: "/proveedores/" },
        ]}
        eyebrow="Seis casas de referencia"
        title={
          <>
            Nuestros <em>proveedores</em>
          </>
        }
      >
        <p>
          Seis casas de referencia, cada una la mejor en lo suyo. Del Mediterráneo a Japón, seleccionadas para la alta
          cocina de Canarias.
        </p>
        <ShareButtons className="mt-8" size="sm" path="/proveedores/" text="Seis casas de referencia para la alta cocina de Canarias, con Bioislas Gourmet." />
      </PageIntro>

      {families.map((f) => {
        const items = providers.filter((p) => p.family === f);
        return (
          <section key={f} className="pt-16 md:pt-24" aria-labelledby={`familia-${f}`}>
            <div className="container-site">
              <div className="mb-8 flex items-baseline justify-between gap-4">
                <h2 id={`familia-${f}`} className="headline text-2xl sm:text-3xl">
                  {familyLabel[f]}
                </h2>
                <p className="text-sm font-semibold text-muted">
                  {items.length} {items.length === 1 ? "casa" : "casas"}
                </p>
              </div>
              <ProviderGrid items={items} columns={f === "mar" ? 4 : 2} showFamily={false} />
            </div>
          </section>
        );
      })}

      <CtaBand
        title="¿Buscas un producto concreto?"
        text="Cuéntanos qué necesitas y te ayudamos a encontrar la casa adecuada."
      />
    </>
  );
}
