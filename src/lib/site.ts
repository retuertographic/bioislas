/**
 * Datos generales de Bioislas Gourmet.
 *
 * Todo lo que va entre corchetes es dato PENDIENTE de confirmar por el cliente
 * (ver "Pendiente" en docs/research/Bio_Islas_web_y_marca.pdf). Al rellenar
 * `tel`/`whatsapp` los botones de llamada y WhatsApp pasan a marcar directamente.
 */

export type ContactChannel = {
  label: string;
  description: string;
  /** Texto visible del teléfono. */
  phoneDisplay: string;
  /** Número en formato internacional sin espacios (p. ej. "+34928000000"). Vacío = pendiente. */
  tel: string;
  email: string;
};

export const site = {
  name: "Bioislas Gourmet",
  shortName: "Bioislas",
  /**
   * Dirección pública de la web, sin "/" final. La fija la publicación:
   * hoy https://bioislas.retuertographicdesign.com y, tras la migración,
   * https://bioislasgourmet.es (ver docs/MIGRACION-DOMINIO.md).
   * Se usa en canónicas, sitemap, datos estructurados y tarjetas para compartir.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://bioislasgourmet.es").replace(/\/$/, ""),
  /** Dominio oficial (textos legales). No cambia con la publicación. */
  domain: "bioislasgourmet.es",
  tagline: "El producto adecuado, en el momento necesario.",
  description:
    "Desde 2009 seleccionamos producto de alta gama de seis casas de referencia y lo servimos a hoteles de cinco estrellas y restaurantes de alto nivel en Canarias.",
  foundingYear: 2009,
  region: "Canarias",

  // ——— Datos legales (PENDIENTES) ———
  legal: {
    company: "[Razón social de Bioislas Gourmet]",
    cif: "[CIF]",
    address: "[Dirección social]",
    registry: "[Datos de inscripción en el Registro Mercantil]",
    email: "[correo@bioislasgourmet.es]",
  },

  address: {
    street: "Polígono Industrial Valle de Güímar, Manzana 13, Parcela 20",
    postalCode: "38500",
    locality: "Güímar",
    region: "Canarias",
    country: "ES",
  },

  hours: "De lunes a viernes, de 9 a 17 h",

  /**
   * Número de WhatsApp en formato internacional (p. ej. "34600000000"). Recibe los
   * formularios. Vacío = pendiente: WhatsApp deja elegir el contacto al enviar.
   */
  whatsapp: "34635285529",

  /**
   * Webhook opcional del CRM (Chat CRM, Make, etc.). Si se rellena, cada envío del
   * formulario se copia ahí en JSON, además de abrirse en WhatsApp.
   */
  crmWebhook: "",

  /** ID de medición de Google Analytics 4 (G-XXXXXXXXXX). Solo se carga con consentimiento. */
  ga4Id: "",

  /** Código de verificación de Google Search Console (meta google-site-verification). */
  gscVerification: "",

  contacts: {
    comercial: {
      label: "Comercial",
      description: "Nuevos clientes, información y condiciones.",
      phoneDisplay: "+34 635 28 55 29",
      tel: "+34635285529",
      email: "[comercial@bioislasgourmet.es]",
    },
    logistica: {
      label: "Logística",
      description: "Pedidos y entregas.",
      phoneDisplay: "+34 659 94 06 84",
      tel: "+34659940684",
      email: "[logistica@bioislasgourmet.es]",
    },
  } satisfies Record<string, ContactChannel>,
} as const;

export const mainNav = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-nosotros/", label: "Sobre nosotros" },
  { href: "/proveedores/", label: "Proveedores" },
  { href: "/contacto/", label: "Contacto" },
] as const;

export const legalNav = [
  { href: "/aviso-legal/", label: "Aviso legal" },
  { href: "/privacidad/", label: "Privacidad" },
  { href: "/cookies/", label: "Cookies" },
  { href: "/portal-transparencia/", label: "Portal de Transparencia" },
] as const;

/** Devuelve true si el valor sigue siendo un marcador "[...]" pendiente. */
export function isPending(value: string): boolean {
  return value.trim() === "" || /^\[.*\]$/.test(value.trim());
}
