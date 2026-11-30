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
 */

export type ProviderFamily = "mar" | "tierra";

export type ProductIcon = "fish" | "shell" | "ham" | "beef" | "leaf";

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
  /** Productos destacados (3–4). */
  products: { name: string; icon: ProductIcon }[];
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
    products: [
      { name: "Lomo de atún rojo", icon: "fish" },
      { name: "Ventresca", icon: "fish" },
      { name: "Tartar de atún rojo", icon: "fish" },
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
    products: [
      { name: "Bogavante", icon: "shell" },
      { name: "Vieira", icon: "shell" },
      { name: "Formatos para cocina", icon: "shell" },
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
    products: [
      { name: "Mariscos del Mediterráneo", icon: "shell" },
      { name: "Carpaccios", icon: "fish" },
      { name: "Tartares", icon: "fish" },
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
    products: [
      { name: "Ostras Amélie", icon: "shell" },
      { name: "Ostras especiales", icon: "shell" },
      { name: "Formatos para sala", icon: "shell" },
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
    products: [
      { name: "Jamón ibérico 100 %", icon: "ham" },
      { name: "Piezas para cocina", icon: "beef" },
      { name: "Línea ecológica", icon: "leaf" },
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
    products: [
      { name: "Wagyu japonés", icon: "beef" },
      { name: "Carnes de origen", icon: "beef" },
      { name: "Cortes de autor", icon: "beef" },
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
