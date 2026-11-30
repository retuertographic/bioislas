import Link from "next/link";
import { ArrowRight, Beef, Fish, Ham, Leaf, Shell } from "lucide-react";
import { familyLabel, type Photo, type ProductIcon, type Provider } from "@/lib/providers";
import { cn } from "@/lib/utils";
import { withBase } from "@/lib/base";

/**
 * Logo del proveedor. Mientras no lleguen los logos oficiales se muestra
 * el nombre de la casa con tratamiento tipográfico neutro.
 */
export function ProviderLogo({ provider, className }: { provider: Provider; className?: string }) {
  if (provider.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={withBase(provider.logo)}
        alt={`Logotipo de ${provider.name}`}
        className={cn("max-h-28 max-w-[78%] w-auto object-contain mix-blend-multiply", className)}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span
      className={cn(
        "font-serif text-[2rem] leading-none font-semibold tracking-[0.04em] text-ink sm:text-[2.2rem]",
        className,
      )}
    >
      {provider.name}
    </span>
  );
}

/**
 * Rejilla de logos tipo "muro de proveedores" (referencia enviada): fondo
 * blanco, logos centrados con mucho aire, línea fina superior y una tarjeta
 * por casa que lleva a su página.
 */
export function ProviderGrid({
  items,
  headingLevel = "h3",
  columns = 3,
  showFamily = true,
}: {
  items: Provider[];
  headingLevel?: "h2" | "h3";
  columns?: 2 | 3 | 4 | 5;
  showFamily?: boolean;
}) {
  const Heading = headingLevel;
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
    5: "sm:grid-cols-2 lg:grid-cols-5",
  }[columns];
  return (
    <ul className={cn("grid grid-cols-1 border-t border-mist pt-4", cols)}>
      {items.map((p) => (
        <li key={p.slug}>
          <article className="group relative flex h-full flex-col items-center rounded-3xl px-6 pt-10 pb-10 text-center transition-colors hover:bg-paper">
            <div
              aria-hidden="true"
              className="flex h-28 w-full items-center justify-center transition-transform duration-300 group-hover:scale-[1.04]"
            >
              <ProviderLogo provider={p} />
            </div>
            <Heading
              className={cn(
                p.logo && !p.logoShowsName
                  ? "mt-2 font-serif text-xl font-semibold tracking-[0.04em] text-ink"
                  : "sr-only",
              )}
            >
              {p.name}
            </Heading>
            {showFamily && (
              <p className="mt-2 text-[0.72rem] font-bold tracking-[0.18em] text-leaf uppercase">
                {familyLabel[p.family]}
              </p>
            )}
            <p className="mt-3 max-w-[18rem] text-[0.95rem] text-carbon">{p.tagline}</p>
            <Link
              href={`/proveedores/${p.slug}/`}
              className="link-arrow mt-5 after:absolute after:inset-0 after:content-['']"
            >
              Conocer más<span className="sr-only"> sobre {p.name}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}

const icons: Record<ProductIcon, typeof Fish> = { fish: Fish, shell: Shell, ham: Ham, beef: Beef, leaf: Leaf };

/** Producto destacado: imagen + nombre (sin ficha). Sin foto, ilustración. */
export function ProductTile({ name, icon, image }: { name: string; icon: ProductIcon; image?: Photo }) {
  const Icon = icons[icon];
  const contain = image?.fit === "contain";
  return (
    <figure className="group overflow-hidden rounded-3xl bg-paper">
      <div
        className={cn(
          "relative flex aspect-[4/3] items-center justify-center overflow-hidden",
          image ? (contain ? "bg-white" : "bg-mist") : "bg-gradient-to-br from-mist to-paper",
        )}
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={withBase(image.src)}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03]",
              contain ? "object-contain p-6" : "object-cover",
            )}
          />
        ) : (
          <span className="flex size-24 items-center justify-center rounded-full bg-white text-leaf shadow-sm">
            <Icon aria-hidden="true" className="size-10" strokeWidth={1.4} />
          </span>
        )}
      </div>
      <figcaption className="px-5 py-4 text-center font-semibold text-ink">{name}</figcaption>
    </figure>
  );
}
