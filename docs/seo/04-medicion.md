# 5 · Medición

## Lo que ya mide la web

Los eventos quedan siempre en `dataLayer` y, si el usuario acepta las cookies de análisis, se envían a Google Analytics 4:

| Evento | Cuándo |
| --- | --- |
| `form_submit_whatsapp` | Se envía un formulario (con el proveedor y la página) |
| `click_whatsapp` | Clic en cualquier enlace de WhatsApp |
| `click_llamar` | Clic en un teléfono |
| `provider_outbound_click` | Clic hacia la web oficial de un proveedor |

GA4 **solo se carga si el usuario acepta las cookies de análisis** en el banner (RGPD/AEPD). Si las rechaza, no se carga nada.

## Activar Google Analytics 4

1. https://analytics.google.com → Crear propiedad «Bioislas Gourmet» → flujo web `https://bioislasgourmet.es`.
2. Copiar el **ID de medición** (`G-XXXXXXXXXX`) en `ga4Id` de `src/lib/site.ts`, o pasárselo al equipo web.
3. En GA4 → Administrar → Eventos: marcar como **conversiones** `form_submit_whatsapp`, `click_whatsapp` y `click_llamar`.
4. Vincular GA4 con Search Console.

## Búsquedas a seguir cada mes (Search Console → Rendimiento)

| Búsqueda | Página objetivo |
| --- | --- |
| balfegó canarias | /proveedores/balfego/ |
| atún rojo balfegó canarias | /proveedores/balfego/ |
| distribuidor balfegó canarias | /proveedores/balfego/ |
| atún rojo tenerife / atún rojo gran canaria | /proveedores/balfego/ |
| ventresca atún rojo canarias | /proveedores/balfego/ |
| ostras amélie canarias | /proveedores/amelie/ |
| wagyu japonés canarias | /proveedores/iberdeli/ |
| jamón beher canarias | /proveedores/beher/ |
| bogavante canadá canarias / vieira canarias | /proveedores/premium-shellfish/ |
| marufina canarias / carpaccio gamba roja | /proveedores/marufina/ |
| proveedor gourmet hostelería canarias | / |

Revisar cada mes: posición media, clics e impresiones de cada búsqueda; consultas nuevas que aparezcan (para añadir preguntas frecuentes); y conversiones en GA4 por página.

Para tener volúmenes de búsqueda reales hace falta una herramienta como Ahrefs. El conector está instalado pero falta autorizarlo en los ajustes de conectores de claude.ai.
