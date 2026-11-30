import type { Metadata } from "next";
import { site } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  /** Ruta canónica, p. ej. "/proveedores/balfego/". */
  path: string;
  /** Imagen para compartir (1200×630, JPEG) en /public. */
  image?: string;
  imageAlt?: string;
};

/**
 * Metadatos de cada página: SEO + tarjetas para compartir (Open Graph para
 * WhatsApp, Facebook, LinkedIn, Telegram… y Twitter Card para X).
 */
export function pageMeta({ title, description, path, image = "/img/og/bioislas.jpg", imageAlt }: PageMetaInput): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: site.name,
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
