# Bioislas Gourmet · Web corporativa

Web corporativa B2B de **Bioislas Gourmet** (bioislasgourmet.es): proveedor de producto de alta gama para hoteles 5★ y restaurantes de alto nivel en Canarias desde 2009.

Hecha sobre la plantilla [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (Next.js 16 + Tailwind v4). Toma como base el layout de medipeix.com (cabecera con logo y menú, foto protagonista, presentación centrada, servicios en círculos y pie de tres columnas), rediseñado con la marca Bioislas y los diseños aprobados por el cliente.

## Páginas

| URL | Contenido |
| --- | --- |
| `/` | Cabecera, presentación, rejilla de proveedores, por qué Bioislas, para quién trabajamos, CTA con formulario |
| `/sobre-nosotros/` | Historia, cómo seleccionamos, servicio (cadena de frío), equipo, CTA |
| `/proveedores/` | Índice por familias: Del mar / De la tierra |
| `/proveedores/<casa>/` | Plantilla ×6: balfego, premium-shellfish, marufina, amelie, beher, iberdeli |
| `/contacto/` | Comercial y Logística, formulario general con RGPD, mapa y horario |
| `/aviso-legal/` `/privacidad/` `/cookies/` `/portal-transparencia/` | Páginas legales |

## Comandos

```bash
npm ci
npm run dev     # desarrollo en http://localhost:3000
npm run check   # lint + tipos + build
npm run build   # genera la web estática en /out (se sube tal cual al hosting)
```

## Publicación

- Hoy: https://bioislas.retuertographicdesign.com/ (GitHub Pages con subdominio de la agencia, `noindex`; se publica sola en cada cambio).
- Migración a bioislasgourmet.es: **pendiente**, sin cambios de código. Ver [docs/MIGRACION-DOMINIO.md](docs/MIGRACION-DOMINIO.md).
- `npm run test:share [URL]` comprueba las vistas previas al compartir (imagen, título, URL). Se ejecuta también tras cada publicación.

## Elementos comunes (se editan una sola vez)

- `src/app/layout.tsx`: cabecera con menú, pie, botones flotantes, banner de cookies y medición, comunes a todas las páginas.
- `src/lib/site.ts`: menús (`mainNav`, `legalNav`), teléfonos, WhatsApp, correos, dirección y dirección pública de la web.
- `src/components/site/`: componentes reutilizables (formulario, botones de compartir, cabeceras de página, plantilla legal, rejilla de proveedores…).
- `src/app/proveedores/[slug]/page.tsx`: una plantilla para las seis páginas de proveedor, alimentada por `src/lib/providers.ts`.

## Dónde se editan los contenidos

- `src/lib/site.ts`: datos de empresa, teléfonos, correos, dirección, horario, número de WhatsApp (recibe los formularios) y webhook opcional del CRM. **Lo que va entre corchetes `[...]` está pendiente de confirmar.**
- `src/lib/providers.ts`: las seis casas (textos, motivos, productos, URL oficial y logo).
- Logos de proveedores: guardarlos en `public/img/proveedores/` y rellenar `logo` en `providers.ts`.
- Fotos: `public/img/`. Todas extraídas de los catálogos oficiales de los proveedores.

## Cumplimiento

- **HTML W3C**: 0 errores y 0 avisos con el validador oficial Nu (vnu) en todas las páginas.
- **Accesibilidad WCAG 2.2 AA**: 0 incidencias con axe-core en escritorio y móvil. Hay enlace para saltar al contenido, foco visible, menú que se maneja con teclado (cierra con Esc) y formularios con errores anunciados. Se respeta `prefers-reduced-motion`.
- **Contraste**: el verde de marca `#71D817` se usa como fondo (texto `#1C2A12`, 8,3:1). Los textos en verde usan `#3B7D0C`, que cumple 5,09:1 sobre blanco.
- **Cookies**: CookieConsent v3, un script de terceros servido desde jsDelivr. Aceptar y rechazar tienen el mismo peso (Guía AEPD), nada se carga sin consentimiento y el pie tiene un botón «Configurar cookies».
- **SEO**: títulos y descripciones por página, URL en español con `/` final, canonical, `sitemap.xml`, `robots.txt` y datos estructurados `Organization` + `LocalBusiness` (Inicio y Contacto) y `BreadcrumbList` (proveedores).
- **Conversión**: los formularios abren WhatsApp con todos los datos ya escritos (y opcionalmente copian el envío a un CRM); formulario en cada proveedor con la casa ya marcada, botón «Pedir información» fijo en la cabecera, botones flotantes de llamada y WhatsApp, y los clics a la web de cada proveedor se registran como evento (`dataLayer`).

## Pendiente del cliente

Logotipo en vectorial, logos y URL de los 6 proveedores, fotos de producto, validar los textos de cada proveedor, teléfonos, correos, dirección y horario, datos legales y contenido del Portal de Transparencia.
