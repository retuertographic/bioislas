# Migración a bioislasgourmet.es (cambio pendiente)

**Estado actual:** la web se publica en https://retuertographic.github.io/bioislas/ (GitHub Pages). Canónicas, sitemap, datos estructurados y tarjetas para compartir (imagen incluida) usan esa dirección, y las vistas previas funcionan ya al compartir en WhatsApp, Facebook, LinkedIn, Telegram o X.

**La migración no requiere tocar código.** Toda la web depende de una sola variable del repositorio, `CUSTOM_DOMAIN`.

| | Sin `CUSTOM_DOMAIN` (hoy) | Con `CUSTOM_DOMAIN=bioislasgourmet.es` |
| --- | --- | --- |
| Dirección pública (`NEXT_PUBLIC_SITE_URL`) | https://retuertographic.github.io/bioislas | https://bioislasgourmet.es |
| Subcarpeta (`NEXT_PUBLIC_BASE_PATH`) | `/bioislas` | ninguna |
| Canónicas, sitemap, Open Graph, datos estructurados | github.io | bioislasgourmet.es |
| Indexación en Google | `noindex` (vista previa) | indexable |
| Archivo `CNAME` | no | sí, se genera solo |

## Pasos el día de la migración

1. **DNS en StackCP** (Manage DNS de bioislasgourmet.es): registros A, AAAA y CNAME `www` de GitHub Pages. La tabla está en [seo/01-dominio-y-search-console.md](seo/01-dominio-y-search-console.md).
2. **GitHub → Settings → Secrets and variables → Actions → Variables**: crear `CUSTOM_DOMAIN` con el valor `bioislasgourmet.es`.
3. **GitHub → Settings → Pages → Custom domain**: `bioislasgourmet.es` → Save. Cuando el DNS esté verificado, activar **Enforce HTTPS**.
4. **Actions → «Publicar en GitHub Pages» → Run workflow** (o subir cualquier cambio).
5. **Comprobar**: el propio flujo ejecuta el test de vistas previas contra el dominio (paso «verify»). También se puede lanzar a mano:
   `npm run test:share -- https://bioislasgourmet.es`
6. **Search Console**: alta del dominio y envío de `https://bioislasgourmet.es/sitemap.xml`.
7. **Facebook y LinkedIn guardan en caché las vistas previas.** Para refrescarlas, pasar las URL principales por https://developers.facebook.com/tools/debug/ y https://www.linkedin.com/post-inspector/.

## Qué pasa con los enlaces ya compartidos

GitHub Pages redirige automáticamente `retuertographic.github.io/bioislas/...` al dominio propio cuando este está configurado, así que los enlaces compartidos antes de la migración siguen funcionando.

## Si algo falla

Borrar la variable `CUSTOM_DOMAIN` y quitar el dominio en Settings → Pages, y relanzar la publicación: la web vuelve a la dirección de GitHub tal y como está hoy.
