import { isPending, site } from "./site";
import { providers } from "./providers";

/** Datos estructurados Organization + LocalBusiness (Inicio y Contacto). */
export function organizationSchema() {
  const tel = site.contacts.comercial.tel;
  const email = site.contacts.comercial.email;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${site.url}/#organizacion`,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/img/inicio-cabecera.webp`,
    description: site.description,
    slogan: site.tagline,
    foundingDate: String(site.foundingYear),
    areaServed: { "@type": "AdministrativeArea", name: "Canarias" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    ...(tel ? { telephone: tel } : {}),
    ...(!isPending(email) ? { email } : {}),
    ...(!isPending(site.address.street)
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            postalCode: site.address.postalCode,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            addressCountry: site.address.country,
          },
        }
      : {}),
    brand: providers.map((p) => ({ "@type": "Brand", name: p.name, url: p.url })),
  };
}
