/**
 * Las seis casas de Bioislas Gourmet.
 *
 * Titulares y frases: "Propuesta de contenido web" (PDF del proyecto).
 * Quiénes son, motivos y SEO: reescritos con los datos de los catálogos
 * oficiales de cada casa (noviembre 2026). Las URL oficiales se han comprobado que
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
    about: "Atún rojo salvaje (Thunnus thynnus) que vive en piscinas frente a L'Ametlla de Mar (Tarragona) y se alimenta solo de pescado salvaje. Cada atún se extrae de forma individual, en su punto óptimo de grasa, y llega con su etiqueta de trazabilidad.",
    reasons: ["Atunes salvajes adultos, de 100 a 300 kg", "Etiqueta de trazabilidad en cada pieza", "Fresco o congelado, los 365 días del año"],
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
    seoDescription: "Atún rojo salvaje Balfegó para hostelería en Canarias: trazabilidad de cada pieza, fresco o congelado todo el año. Lomo, ventresca y más cortes.",
  },
  {
    slug: "premium-shellfish",
    name: "Premium Shellfish",
    family: "mar",
    tagline: "Bogavante de Canadá y vieira salvaje.",
    headline: "Bogavante y vieira de alta calidad.",
    about: "Marisco de sus mejores orígenes: bogavante de Canadá, vieira salvaje de Canadá, Escocia y Argentina, langosta de Australia y cigala de Escocia. En formatos pensados para el trabajo diario de una cocina profesional.",
    reasons: ["Bogavante de Canadá, carne cruda HPP al vacío", "Vieira salvaje, congelada a bordo", "Envases aptos para cocinar al vapor"],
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
    seoTitle: "Bogavante y vieira Premium Shellfish · Bioislas Gourmet",
    seoDescription: "Bogavante de Canadá y vieira salvaje Premium Shellfish para la alta cocina de Canarias. Formatos profesionales. Pide información.",
  },
  {
    slug: "marufina",
    name: "Marufina",
    family: "mar",
    tagline: "Mariscos del Mediterráneo, carpaccios y tartares.",
    headline: "El Mediterráneo, listo para el plato.",
    about: "Más de medio siglo seleccionando marisco del Mediterráneo desde Santa Pola: gamba roja, carabinero, cigala o quisquilla. Lo congela a bordo a –60 °C y lo convierte en carpaccios, tartares y elaborados listos para emplatar.",
    reasons: ["Marisco congelado a bordo a –60 °C", "Carpaccios de 5 a 250 g, listos para emplatar", "Martín Berasategui, embajador de su calidad"],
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
    seoDescription: "Gamba roja, carpaccios y tartares de marisco Marufina, congelados a bordo a –60 °C, para la hostelería de Canarias.",
  },
  {
    slug: "amelie",
    name: "Amélie",
    family: "mar",
    tagline: "La ostra francesa que ha reinventado el savoir-faire.",
    headline: "La ostra francesa que ha reinventado el savoir-faire.",
    about: "Ostras de Marennes-Oléron, la gran zona ostrícola de Francia, criadas por Sarah y su hermano, tercera generación de ostricultores. Cada ostra se afina durante un mes en las «claires», antiguas salinas romanas, con solo 20 ostras por m².",
    reasons: ["Afinadas en las claires de Marennes-Oléron", "Selección pieza a pieza: forma, concha y llenado", "Oro en el Concours Général Agricole (2015, 2019 y 2024)"],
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
    seoDescription: "Ostras Amélie de Marennes-Oléron, afinadas en claires y premiadas en el Concours Général Agricole, para la alta cocina de Canarias.",
  },
  {
    slug: "beher",
    name: "BEHER",
    family: "tierra",
    tagline: "Cerdo ibérico 100 %, también ecológico.",
    headline: "Ibérico 100 %, también ecológico.",
    about: "Empresa familiar de Guijuelo (Salamanca) que elabora ibérico desde 1930 y hoy dirige la tercera generación. Cría sus propios cerdos de raza 100 % ibérica, en libertad, y cura sus jamones de bellota entre 40 y 44 meses.",
    reasons: ["Cerdos propios de raza 100 % ibérica", "Jamón de bellota «Pata Negra», 40-44 meses de curación", "Piezas enteras, para corte y loncheadas"],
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
    seoDescription: "Ibérico 100 % BEHER para hostelería en Canarias: jamón de bellota Pata Negra, lomos, embutidos y loncheados. Desde 1930.",
  },
  {
    slug: "iberdeli",
    name: "Iberdeli",
    family: "tierra",
    tagline: "Carnes selectas de todo el mundo, como el wagyu japonés.",
    headline: "Carnes selectas de todo el mundo.",
    about: "Importadora de carnes de Japón, Estados Unidos, Canadá, Australia y Uruguay. Con The Premium Beef ofrece cortes porcionados, sin mermas y ultracongelados en su punto de frescura, listos para tu cocina.",
    reasons: ["Wagyu japonés A5 de Kagoshima (Satsuma) y Miyazaki", "Cortes porcionados y ultracongelados, sin mermas", "Angus de Canadá, EE. UU., Australia y Uruguay"],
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
    seoDescription: "Wagyu japonés A5 y angus de importación Iberdeli para la hostelería de Canarias. Cortes porcionados, sin mermas, para cocina de autor.",
  },
];

export const familyLabel: Record<ProviderFamily, string> = {
  mar: "Del mar",
  tierra: "De la tierra",
};

export function getProvider(slug: string): Provider | undefined {
  return providers.find((p) => p.slug === slug);
}
