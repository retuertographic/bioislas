import type { Metadata } from "next";
import { site } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  /** Ruta canónica, p. ej. "/proveedores/balfego/". */
  path: string;
  /** Foto para compartir (1200×630, JPEG) en /public. Sin ella se usa el logotipo. */
  image?: string;
  imageAlt?: string;
};

/**
 * Metadatos de cada página: SEO + tarjetas para compartir (Open Graph para
 * WhatsApp, Facebook, LinkedIn, Telegram… y Twitter Card para X).
 */
/** Tarjeta con el logotipo: imagen de reserva en todas las páginas. */
export const OG_LOGO = { path: "/img/og/logo.jpg", alt: "Bioislas Gourmet · El producto adecuado, en el momento necesario" };

export function pageMeta({ title, description, path, image, imageAlt }: PageMetaInput): Metadata {
  // URLs absolutas con la dirección pública completa (incluida la subcarpeta de
  // GitHub Pages): las redes sociales necesitan la ruta exacta de la imagen.
  const url = `${site.url}${path}`;
  // Primero la foto de la página (si la tiene); el logotipo siempre como reserva.
  const og = (src: string, alt: string) => ({ url: `${site.url}${src}`, width: 1200, height: 630, type: "image/jpeg", alt });
  const images = [...(image ? [og(image, imageAlt ?? title)] : []), og(OG_LOGO.path, OG_LOGO.alt)];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: site.name,
      url,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
