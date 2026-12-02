# Migración a bioislasgourmet.es (cambio pendiente)

**Estado actual:** la web se publica en https://bioislas.retuertographicdesign.com/ (GitHub Pages con el subdominio de la agencia; registro CNAME `bioislas` → `retuertographic.github.io` en SiteGround). Canónicas, sitemap, datos estructurados y tarjetas para compartir usan esa dirección, y la web lleva `noindex` para que Google solo indexe el dominio definitivo del cliente.

**La migración no requiere tocar código.** El dominio sale de la variable de repositorio `CUSTOM_DOMAIN`; si no existe, se usa el subdominio de la agencia.

| | Hoy (sin `CUSTOM_DOMAIN`) | Con `CUSTOM_DOMAIN=bioislasgourmet.es` |
| --- | --- | --- |
| Dirección pública (`NEXT_PUBLIC_SITE_URL`) | https://bioislas.retuertographicdesign.com | https://bioislasgourmet.es |
| Canónicas, sitemap, Open Graph, datos estructurados | subdominio de la agencia | bioislasgourmet.es |
| Indexación en Google | `noindex` | indexable |
| Archivo `CNAME` | bioislas.retuertographicdesign.com | bioislasgourmet.es |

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

Al cambiar el dominio en Settings → Pages, GitHub redirige `retuertographic.github.io/bioislas/...` al nuevo dominio. Los enlaces ya compartidos con el subdominio de la agencia no se redirigen solos: para conservarlos, deja una redirección 301 de `bioislas.retuertographicdesign.com` a `bioislasgourmet.es` en SiteGround.

## Si algo falla

Borrar la variable `CUSTOM_DOMAIN`, volver a poner `bioislas.retuertographicdesign.com` en Settings → Pages y relanzar la publicación: la web vuelve al subdominio de la agencia.
