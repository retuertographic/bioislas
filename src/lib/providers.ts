/**
 * Las seis casas de Bioislas Gourmet.
 *
 * Textos tomados de la "Propuesta de contenido web" (PDF del proyecto).
 * Las descripciones marcadas como [Validar.] en el documento se deben validar
 * con cada proveedor o catálogo. Las URL oficiales se han comprobado que
 * responden, pero deben confirmarse con el cliente.
 *
 * Logos: guardar en /public/img/proveedores/<slug>.(svg|webp|png) y rellenar `logo`
 * (y `logoShowsName`). Sin logo se muestra el nombre tipográfico.
 * Balfegó: logo enviado por el cliente. Resto: extraídos de los catálogos
 * oficiales de cada casa (docs/design-references/proveedores).
 * Fotos de producto: extraídas de los catálogos oficiales de cada casa.
 */

export type ProviderFamily = "mar" | "tierra";

export type ProductIcon = "fish" | "shell" | "ham" | "beef" | "leaf";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "contain" para recortes sobre fondo blanco (no se recortan). */
  fit?: "cover" | "contain";
};

export type Product = { name: string; icon: ProductIcon; image?: Photo };

export type Provider = {
  slug: string;
  name: string;
  family: ProviderFamily;
  /** Frase corta del esquema (tarjetas). */
  tagline: string;
  /** Segunda parte del H1 de su página. */
  headline: string;
  /** Quiénes son (2–3 líneas). */
  about: string;
  /** Por qué la elegimos (3 puntos). */
  reasons: [string, string, string];
  /** Productos destacados (3–4). Sin `image` se muestra una ilustración. */
  products: Product[];
  /** Foto de producto de la cabecera (si falta, se muestra el logo en grande). */
  heroImage?: Photo;
  /** Intro del formulario. */
  formLead: string;
  url: string;
  logo?: string;
  /** true si el logo ya incluye el nombre de la casa (si no, se muestra el nombre debajo). */
  logoShowsName?: boolean;
  /** SEO */
  seoTitle: string;
  seoDescription: string;
};

export const providers: Provider[] = [
  {
    slug: "balfego",
    name: "Balfegó",
    family: "mar",
    tagline: "El auténtico atún rojo.",
    headline: "El auténtico atún rojo.",
    about:
      "Casa mediterránea especializada en atún rojo, con control de cada pieza desde el mar hasta tu cocina.",
    reasons: ["Origen Mediterráneo", "Trazabilidad de cada pieza", "Un producto que se reconoce en el plato"],
    heroImage: { src: "/img/proveedores/fotos/balfego-hero.webp", alt: "Lomo de atún rojo Balfegó sobre unas brasas", width: 771, height: 620 },
    products: [
      { name: "Lomo: akami y chutoro", icon: "fish", image: { src: "/img/proveedores/fotos/balfego-lomo.webp", alt: "Lomo de atún rojo entero", width: 603, height: 305, fit: "contain" } },
      { name: "Ventresca", icon: "fish", image: { src: "/img/proveedores/fotos/balfego-ventresca.webp", alt: "Pieza de ventresca de atún rojo", width: 404, height: 355, fit: "contain" } },
      { name: "Carne de la espina, para tartares", icon: "fish", image: { src: "/img/proveedores/fotos/balfego-espina.webp", alt: "Carne de la espina de atún rojo troceada", width: 545, height: 362, fit: "contain" } },
    ],
    formLead: "¿Te interesa el atún rojo Balfegó? Te enviamos información y condiciones.",
    url: "https://balfego.com/",
    logo: "/img/proveedores/balfego.webp",
    logoShowsName: true,
    seoTitle: "Atún rojo Balfegó en Canarias · Bioislas Gourmet",
    seoDescription:
      "Atún rojo Balfegó para hostelería en Canarias: origen Mediterráneo y trazabilidad de cada pieza. Pide información y condiciones.",
  },
  {
    slug: "premium-shellfish",
    name: "Premium Shellfish",
    family: "mar",
    tagline: "Bogavante y vieira, sostenibles (MSC).",
    headline: "Bogavante y vieira de alta calidad.",
    about:
      "Marisco salvaje de aguas frías, capturado de forma sostenible y certificado por MSC.",
    reasons: ["Certificación MSC", "Calidad constante todo el año", "Formatos pensados para cocina profesional"],
    heroImage: { src: "/img/proveedores/fotos/premium-shellfish-hero.webp", alt: "Vieiras crudas junto a una cola de bogavante", width: 1400, height: 434 },
    products: [
      { name: "Vieira", icon: "shell", image: { src: "/img/proveedores/fotos/premium-shellfish-vieira.webp", alt: "Vieiras crudas peladas", width: 900, height: 360 } },
      { name: "Bogavante", icon: "shell", image: { src: "/img/proveedores/fotos/premium-shellfish-plato.webp", alt: "Bogavante asado servido sobre un sofrito con yema", width: 560, height: 560 } },
      { name: "Colas de bogavante", icon: "shell", image: { src: "/img/proveedores/fotos/premium-shellfish-cola.webp", alt: "Cola de bogavante cruda con caparazón", width: 1699, height: 490, fit: "contain" } },
    ],
    formLead: "¿Bogavante o vieira para tu carta? Cuéntanos qué necesitas.",
    url: "https://premiumshellfish.com/",
    logo: "/img/proveedores/premium-shellfish.webp",
    logoShowsName: true,
    seoTitle: "Bogavante y vieira MSC en Canarias · Bioislas Gourmet",
    seoDescription:
      "Bogavante y vieira Premium Shellfish con certificación MSC para la alta cocina de Canarias. Pide información.",
  },
  {
    slug: "marufina",
    name: "Marufina",
    family: "mar",
    tagline: "Mariscos del Mediterráneo, carpaccios y tartares.",
    headline: "El Mediterráneo, listo para el plato.",
    about:
      "Mariscos del Mediterráneo desde Santa Pola, con una línea de carpaccios y tartares lista para emplatar.",
    reasons: [
      "Producto mediterráneo",
      "Carpaccios y tartares que ahorran tiempo en cocina",
      "Regularidad en cada servicio",
    ],
    heroImage: { src: "/img/proveedores/fotos/marufina-hero.webp", alt: "Rollito de pescado blanco con salsa anaranjada, gel verde y flores comestibles", width: 870, height: 793 },
    products: [
      { name: "Gamba roja del Mediterráneo", icon: "shell", image: { src: "/img/proveedores/fotos/marufina-gamba.webp", alt: "Gambas rojas sobre hielo picado", width: 900, height: 845 } },
      { name: "Carpaccios", icon: "fish", image: { src: "/img/proveedores/fotos/marufina-carpaccio.webp", alt: "Carpaccio de gamba con encurtidos, huevas y flores", width: 869, height: 840 } },
      { name: "Tartares", icon: "fish", image: { src: "/img/proveedores/fotos/marufina-tartar.webp", alt: "Tartar de marisco sobre crema de yema, con trufa", width: 869, height: 900 } },
    ],
    formLead: "¿Quieres probar los carpaccios y tartares de Marufina?",
    url: "https://marufina.com/",
    logo: "/img/proveedores/marufina.webp",
    logoShowsName: true,
    seoTitle: "Marisco Marufina en Canarias · Bioislas Gourmet",
    seoDescription:
      "Mariscos del Mediterráneo, carpaccios y tartares Marufina para hostelería en Canarias.",
  },
  {
    slug: "amelie",
    name: "Amélie",
    family: "mar",
    tagline: "La ostra francesa que ha reinventado el savoir-faire.",
    headline: "La ostra francesa que ha reinventado el savoir-faire.",
    about: "Ostras francesas de una casa que ha sabido renovar la tradición ostrícola.",
    reasons: ["Tradición francesa", "Sabor reconocible", "Presentación a la altura de una sala de alto nivel"],
    heroImage: { src: "/img/proveedores/fotos/amelie-hero.webp", alt: "Ostras Amélie abiertas con huevas de salmón sobre tabla de madera, junto a una caja de ostras", width: 729, height: 1091 },
    products: [
      { name: "Ostras Amélie", icon: "shell", image: { src: "/img/proveedores/fotos/amelie-ostras.webp", alt: "Tres ostras abiertas con huevas de salmón", width: 709, height: 500 } },
      { name: "Presentación en caja", icon: "shell", image: { src: "/img/proveedores/fotos/amelie-caja.webp", alt: "Caja de madera con ostras Amélie cerradas", width: 729, height: 420 } },
      { name: "Afinadas en claires de Marennes-Oléron", icon: "leaf", image: { src: "/img/proveedores/fotos/amelie-claires.webp", alt: "Vista aérea de los estanques de afinado de Marennes-Oléron", width: 729, height: 540 } },
    ],
    formLead: "¿Ostras Amélie en tu carta? Te informamos.",
    url: "https://huitresamelie.com/",
    logo: "/img/proveedores/amelie.webp",
    logoShowsName: true,
    seoTitle: "Ostras Amélie en Canarias · Bioislas Gourmet",
    seoDescription:
      "Ostras francesas Amélie para la alta cocina de Canarias. Tradición ostrícola renovada. Pide información.",
  },
  {
    slug: "beher",
    name: "BEHER",
    family: "tierra",
    tagline: "Cerdo ibérico 100 %, también ecológico.",
    headline: "Ibérico 100 %, también ecológico.",
    about: "Casa de referencia en cerdo ibérico 100 %, con línea ecológica.",
    reasons: ["100 % ibérico", "Opción ecológica", "Piezas para cocina y para corte"],
    heroImage: { src: "/img/proveedores/fotos/beher-hero.webp", alt: "Bandeja de jamón ibérico BEHER loncheado", width: 952, height: 740 },
    products: [
      { name: "Jamón de bellota 100 % ibérico", icon: "ham", image: { src: "/img/proveedores/fotos/beher-jamon.webp", alt: "Jamón de bellota BEHER entero", width: 314, height: 1244, fit: "contain" } },
      { name: "Lomo y embutidos de bellota", icon: "ham", image: { src: "/img/proveedores/fotos/beher-lomos.webp", alt: "Lomo, chorizo y salchichón de bellota BEHER en piezas enteras", width: 900, height: 353, fit: "contain" } },
      { name: "Medias piezas para corte", icon: "ham", image: { src: "/img/proveedores/fotos/beher-medias-piezas.webp", alt: "Medias piezas de lomo, chorizo y salchichón ibéricos", width: 900, height: 287, fit: "contain" } },
    ],
    formLead: "¿Qué piezas de ibérico necesitas? Cuéntanos.",
    url: "https://beher.com/",
    logo: "/img/proveedores/beher.webp",
    logoShowsName: true,
    seoTitle: "Ibérico BEHER en Canarias · Bioislas Gourmet",
    seoDescription:
      "Cerdo ibérico 100 % BEHER, también ecológico, para hostelería en Canarias. Piezas para cocina y para corte.",
  },
  {
    slug: "iberdeli",
    name: "Iberdeli",
    family: "tierra",
    tagline: "Carnes selectas de todo el mundo, como el wagyu japonés.",
    headline: "Carnes selectas de todo el mundo.",
    about:
      "Importadora de carnes selectas de los mejores orígenes, con wagyu japonés entre sus referencias.",
    reasons: ["Orígenes de primer nivel", "Wagyu japonés", "Cortes para cocina de autor"],
    heroImage: { src: "/img/proveedores/fotos/iberdeli-hero.webp", alt: "Corte de carne roja marmoleada sobre tabla de madera", width: 771, height: 738 },
    products: [
      { name: "Wagyu japonés A5", icon: "beef", image: { src: "/img/proveedores/fotos/iberdeli-wagyu.webp", alt: "Lomo bajo de wagyu A5 con alto marmoleo", width: 756, height: 496 } },
      { name: "Angus de importación", icon: "beef", image: { src: "/img/proveedores/fotos/iberdeli-angus.webp", alt: "Lomo alto de angus cortado", width: 753, height: 496 } },
      { name: "Tomahawk", icon: "beef", image: { src: "/img/proveedores/fotos/iberdeli-tomahawk.webp", alt: "Chuleta tomahawk con hueso largo", width: 750, height: 500 } },
    ],
    formLead: "¿Buscas un corte concreto? Te ayudamos a encontrarlo.",
    url: "https://iberdeli.es/",
    logo: "/img/proveedores/iberdeli.webp",
    logoShowsName: true,
    seoTitle: "Wagyu y carnes selectas Iberdeli · Bioislas Gourmet",
    seoDescription:
      "Wagyu japonés y carnes selectas Iberdeli para la hostelería de Canarias. Cortes para cocina de autor.",
  },
];

export const familyLabel: Record<ProviderFamily, string> = {
  mar: "Del mar",
  tierra: "De la tierra",
};

export function getProvider(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}
