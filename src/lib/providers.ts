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

export type GuideItem = { name: string; text: string };
export type Faq = { q: string; a: string };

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
  /** Subtítulo local para SEO (bajo el H1). */
  localTitle: string;
  /** Guía de cortes o productos, con datos del catálogo. */
  guide: { title: string; items: GuideItem[] };
  /** Cómo lo servimos en Canarias. */
  service: string;
  /** Preguntas frecuentes propias de la casa (se añaden las comunes). */
  faqs: Faq[];
  /** Intro del formulario. */
  formLead: string;
  url: string;
  /** Catálogo oficial en PDF para descargar (en /public/catalogos). */
  catalog: { file: string; pages: number; sizeMb: string };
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
      { name: "Carne de la espina (nakaochi)", icon: "fish", image: { src: "/img/proveedores/fotos/balfego-espina.webp", alt: "Carne de la espina de atún rojo troceada", width: 545, height: 362, fit: "contain" } },
    ],
    localTitle: "Distribuidor de atún rojo Balfegó en Canarias",
    guide: {
      title: "Guía de cortes del atún rojo Balfegó",
      items: [
        { name: "Lomo: akami y chutoro", text: "El akami es la parte interior del lomo, roja y de sabor intenso; el chutoro, la exterior, rosada y más melosa. Su combinación define al auténtico atún rojo. En lomo entero, taco, tableta o rodajas." },
        { name: "Ventresca (ootoro)", text: "La parte ventral, la más grasa y rosada. Máxima expresión del sushi y el sashimi, y también a la brasa, a la plancha o en escabeche. En pieza entera, media ventresca, tira o sakus." },
        { name: "Morrillo", text: "Grasa parecida a la de la ventresca, con una carne más firme. A la plancha o a la brasa, con ácidos o en escabeche. Se recomienda cocinarlo por completo." },
        { name: "Carrillera", text: "La parte interna de la cara. Fibrosa: a la plancha a baja temperatura, a la brasa o enharinada y guisada." },
        { name: "Secreto", text: "Pieza interna de sabor intenso. En crudo, en nigiris o carpaccio muy fino; en caliente, a la plancha o en guiso." },
        { name: "Punta de lomo", text: "El final del lomo, muy versátil: para terminar un tartar, en encebollado, hamburguesas o albóndigas." },
        { name: "Carne de la espina (nakaochi)", text: "La carne junto a la espina, de consumo inmediato. Para ceviches, tiraditos, ensaladas, hamburguesas o albóndigas." },
      ],
    },
    service: "Balfegó trabaja su atún fresco y congelado los 365 días del año, y cada pieza llega con su etiqueta de trazabilidad. Te asesoramos sobre el corte y el formato que mejor encajan con tu carta y cuidamos la cadena de frío hasta tu cocina.",
    faqs: [
      { q: "¿Qué diferencia hay entre akami, chutoro y ventresca?", a: "El akami es la parte interior del lomo, magra y roja. El chutoro, la exterior, tiene una grasa intermedia. La ventresca (ootoro) es la parte ventral, la más grasa y melosa." },
      { q: "¿Cómo sé que es atún rojo Balfegó auténtico?", a: "Cada pieza lleva la etiqueta de trazabilidad de Balfegó, con el origen, el tamaño, la grasa, el peso y el recorrido del atún hasta tu cocina." },
      { q: "¿Servís el atún Balfegó fresco o congelado?", a: "Balfegó trabaja los dos formatos todo el año. Cuéntanos qué cortes necesitas y te confirmamos disponibilidad y condiciones para tu cocina." },
    ],
    formLead: "¿Te interesa el atún rojo Balfegó? Te enviamos información y condiciones.",
    url: "https://balfego.com/",
    catalog: { file: "/catalogos/catalogo-balfego.pdf", pages: 17, sizeMb: "2,7" },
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
    localTitle: "Distribuidor de bogavante y vieira Premium Shellfish en Canarias",
    guide: {
      title: "Guía de productos Premium Shellfish",
      items: [
        { name: "Bogavante de Canadá", text: "Homarus americanus en carne cruda HPP: pinzas, codos, patas y mix de carne al vacío en paquetes de 227 g; duo (cola y dos pinzas), colas y medio bogavante en envases aptos para cocinar al vapor." },
        { name: "Vieira salvaje", text: "Sin coral y congelada a bordo. De Canadá (Placopecten magellanicus), Escocia (Pecten maximus) y Argentina (Zygochlamys patagonica), en varios calibres." },
        { name: "Carpaccio de vieira", text: "Listo para emplatar: 35 g (14 cm) para tapas, 60 g (18 cm) para platos de carta y formato rectangular para sushi y makis." },
        { name: "Langosta de Australia", text: "Panulirus cygnus entera (420-490 g) o en mitades (210-245 g)." },
        { name: "Cigala de Escocia", text: "Nephrops norvegicus pescada y procesada el mismo día, en calibres de 3XL a XS." },
      ],
    },
    service: "Marisco congelado en origen, con tablas de cocción para cada formato (vapor, horno mixto o plancha). Te ayudamos a elegir calibre y formato según el plato y el volumen de tu cocina.",
    faqs: [
      { q: "¿Qué es la carne de bogavante HPP?", a: "Carne cruda de bogavante separada de la cáscara mediante altas presiones (HPP). Llega lista para cocinar y te ahorra el trabajo de pelarlo." },
      { q: "¿Cómo se cocina el bogavante Premium Shellfish?", a: "Siempre descongelado y con el horno precalentado. El duo, por ejemplo, se cocina al vapor a 85 °C en unos 5 minutos; cada formato tiene su tabla de cocción." },
    ],
    formLead: "¿Bogavante o vieira para tu carta? Cuéntanos qué necesitas.",
    url: "https://premiumshellfish.com/",
    catalog: { file: "/catalogos/catalogo-premium-shellfish.pdf", pages: 13, sizeMb: "3,6" },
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
    localTitle: "Distribuidor de marisco Marufina en Canarias",
    guide: {
      title: "Guía de productos Marufina",
      items: [
        { name: "Marisco del Mediterráneo", text: "Gamba roja (Aristeus antennatus), gamba blanca, cigala, carabinero y quisquilla, congelados a bordo a –60 °C, en formatos de 1 y 2 kg." },
        { name: "Carpaccios", text: "De 5 g para catering, 30 g individuales, 60 y 80 g para compartir y 250 g para arroces. De gambón, quisquilla, gamba roja, carabinero o cigala, en flowpack individual." },
        { name: "Tartar y lingote", text: "Tartar de marisco ligeramente troceado, listo para emplatar, y lingote de marisco de 50 g para presentaciones creativas." },
        { name: "Croquetas, gyozas y rollitos", text: "Croquetas de quisquilla y de gamba roja con panko, gyozas y rollitos de quisquilla." },
        { name: "Fondos y caldos", text: "Fondos, caldos y condimentos de marisco para la base de arroces y salsas." },
      ],
    },
    service: "Marisco ultracongelado en el mar que llega a tu cocina con el sabor del recién pescado. Los carpaccios, en flowpack individual, se usan al momento y en porciones exactas.",
    faqs: [
      { q: "¿Los carpaccios de Marufina vienen listos?", a: "Sí. Llegan en flowpack individual, listos para aderezar y emplatar, en raciones de 5 a 250 g." },
      { q: "¿Qué marisco del Mediterráneo trabaja Marufina?", a: "Gamba roja, gamba blanca, cigala, carabinero y quisquilla, congelados a bordo a –60 °C." },
    ],
    formLead: "¿Quieres probar los carpaccios y tartares de Marufina?",
    url: "https://marufina.com/",
    catalog: { file: "/catalogos/catalogo-marufina.pdf", pages: 32, sizeMb: "3,7" },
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
    localTitle: "Ostras Amélie de Marennes-Oléron en Canarias",
    guide: {
      title: "Variedades de ostras Amélie",
      items: [
        { name: "XO Extraordinaire", text: "Todo el año. Índice de llenado superior al 15 %, carne compacta y crujiente y concha de dureza extrema." },
        { name: "Spéciale de Claire", text: "Criada en parques expuestos a las corrientes y seleccionada por su carnosidad: sabor equilibrado, largo en boca y un sutil toque dulce." },
        { name: "Spéciale de Claire Verte", text: "De temporada. Afinada de 15 a 30 días en claires con una microalga, la Navicula azul, que le da su color esmeralda." },
        { name: "Amélie Cocktail", text: "Todo el año. Carne densa y degustación sencilla: la ostra de recepciones y aperitivos." },
      ],
    },
    service: "Ostras de Marennes-Oléron afinadas en claires y seleccionadas pieza a pieza. Te asesoramos sobre la variedad según el uso: degustación en crudo, recepción o plato de carta.",
    faqs: [
      { q: "¿Qué ostra Amélie elegir para mi carta?", a: "Para degustación, la XO Extraordinaire o la Spéciale de Claire; para recepciones y aperitivos, la Amélie Cocktail. La Verte es de temporada." },
      { q: "¿Qué premios tienen las ostras Amélie?", a: "Oro en el Concours Général Agricole (2015, 2019 y 2024), oro en los Singapore Awards 2023 y, en los Great Taste Awards 2024, la XO y las Spéciale de Claire entre los 50 mejores productos." },
    ],
    formLead: "¿Ostras Amélie en tu carta? Te informamos.",
    url: "https://huitresamelie.com/",
    catalog: { file: "/catalogos/catalogo-amelie.pdf", pages: 13, sizeMb: "1,8" },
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
    localTitle: "Distribuidor de ibérico BEHER en Canarias",
    guide: {
      title: "Guía de productos BEHER",
      items: [
        { name: "Jamón de bellota 100 % ibérico ORO «Pata Negra»", text: "Precinto negro, de 40 a 44 meses de curación y de 7 a 9 kg. También en centro de jamón de 4 a 5 kg." },
        { name: "Jamón de cebo de campo 100 % ibérico ROJA", text: "Precinto verde, de 32 a 36 meses de curación y de 7,5 a 9 kg." },
        { name: "Paletas, lomos y embutidos", text: "Paletas, lomo, chorizo y salchichón 100 % ibéricos, en piezas enteras o medias piezas." },
        { name: "Loncheados", text: "Loncheado a máquina y a cuchillo, en sobres y bandejas de hostelería de 150 y 250 g." },
        { name: "Otros formatos", text: "Tacos de jamón y paleta, y panceta 100 % ibérica." },
      ],
    },
    service: "Piezas enteras para cortar en sala, centros para cocina y loncheados listos para servir. Sus jamones llevan el sello sin gluten.",
    faqs: [
      { q: "¿Qué diferencia hay entre el precinto negro y el verde?", a: "El precinto negro corresponde al jamón de bellota 100 % ibérico («Pata Negra»); el verde, al de cebo de campo 100 % ibérico." },
      { q: "¿Tenéis ibérico BEHER loncheado para hostelería?", a: "Sí: sobres y bandejas de hostelería de 150 y 250 g, loncheados a máquina o a cuchillo." },
    ],
    formLead: "¿Qué piezas de ibérico necesitas? Cuéntanos.",
    url: "https://beher.com/",
    catalog: { file: "/catalogos/catalogo-beher.pdf", pages: 20, sizeMb: "4,2" },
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
    localTitle: "Distribuidor de wagyu y carnes Iberdeli en Canarias",
    guide: {
      title: "Guía de carnes Iberdeli",
      items: [
        { name: "Wagyu japonés A5", text: "De Kagoshima (Satsuma), la prefectura con mayor producción de wagyu de Japón, y de Miyazaki. Marmoleado muy marcado y gran jugosidad, en lomo bajo, solomillo, picanha, lingotes saku y dados para tataki." },
        { name: "Angus de importación", text: "Lomo alto y lomo bajo de Estados Unidos, Canadá (Heritage Angus), Australia y Uruguay." },
        { name: "La Finca Imperial (Uruguay)", text: "Ganado criado en las pampas de Uruguay por la empresa familiar Pando, con acabado a grano: carne tierna y de veteado abundante." },
        { name: "Cortes especiales", text: "Tomahawk de Australia y T-bone USA Choice." },
      ],
    },
    service: "Con The Premium Beef, Iberdeli trabaja cortes porcionados y ultracongelados en su punto de frescura: pides el gramaje exacto (por ejemplo, lomo bajo de wagyu A5 de 160 a 220 g) y no hay mermas.",
    faqs: [
      { q: "¿Qué significa wagyu A5?", a: "Es la calificación más alta de la carne de vacuno japonesa, que valora el rendimiento y la calidad de la carne, con el marmoleado como factor clave." },
      { q: "¿El wagyu de Iberdeli llega porcionado?", a: "Sí. Se sirve en cortes porcionados de gramaje fijo y ultracongelados, listos para tu cocina y sin mermas." },
    ],
    formLead: "¿Buscas un corte concreto? Te ayudamos a encontrarlo.",
    url: "https://iberdeli.es/",
    catalog: { file: "/catalogos/catalogo-iberdeli.pdf", pages: 36, sizeMb: "2,6" },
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

/** Preguntas comunes a todas las casas (SEO local). */
export function commonFaqs(p: Provider): Faq[] {
  return [
    {
      q: `¿Dónde comprar ${p.name} en Canarias?`,
      a: `En Bioislas Gourmet distribuimos ${p.name} a hoteles y restaurantes de Canarias desde 2009. Pídenos información por WhatsApp o desde el formulario de esta página y te enviamos condiciones.`,
    },
    {
      q: "¿Llegáis a mi isla?",
      a: "Servimos a la alta hostelería de Canarias. Cuéntanos dónde está tu cocina, en Tenerife, Gran Canaria o cualquier otra isla, y te confirmamos cómo te lo hacemos llegar.",
    },
    {
      q: "¿Trabajáis con particulares?",
      a: "Nuestro servicio está pensado para profesionales de la cocina: hoteles, restaurantes y empresas de catering.",
    },
  ];
}
