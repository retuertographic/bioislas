import type { MetadataRoute } from "next";
import { providers } from "@/lib/providers";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/sobre-nosotros/", "/proveedores/", "/contacto/", "/aviso-legal/", "/privacidad/", "/cookies/", "/portal-transparencia/"];
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, priority: r === "/" ? 1 : r.includes("legal") || r.includes("cookies") || r.includes("privacidad") || r.includes("transparencia") ? 0.3 : 0.8 })),
    ...providers.map((p) => ({ url: `${site.url}/proveedores/${p.slug}/`, priority: 0.9 })),
  ];
}
