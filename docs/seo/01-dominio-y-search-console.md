# 1 · Dominio propio y Google Search Console

Resumen completo de la migración, con la tabla de qué cambia: [../MIGRACION-DOMINIO.md](../MIGRACION-DOMINIO.md).

Mientras la web esté en el subdominio de la agencia (`bioislas.retuertographicdesign.com`) lleva la etiqueta `noindex`, para que Google no indexe una copia de prueba. **Hasta que no se publique en bioislasgourmet.es no empezará a posicionar.**

## Paso 1 · DNS en StackCP (Manage DNS del dominio bioislasgourmet.es)

Borrar los registros A / AAAA / CNAME `www` que existan y crear estos:

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | retuertographic.github.io |

## Paso 2 · GitHub

1. **Settings → Secrets and variables → Actions → Variables → New repository variable**: nombre `CUSTOM_DOMAIN`, valor `bioislasgourmet.es`.
2. **Settings → Pages → Custom domain**: `bioislasgourmet.es` → Save. Cuando GitHub compruebe el DNS, marcar **Enforce HTTPS**.
3. Relanzar la publicación (pestaña Actions → «Publicar en GitHub Pages» → Run workflow), o subir cualquier cambio.

Con la variable `CUSTOM_DOMAIN` la web se compila en la raíz del dominio, sin `/bioislas`, y sin `noindex`.

## Paso 3 · Google Search Console

1. Entrar en https://search.google.com/search-console con la cuenta de Google de Bioislas.
2. Añadir propiedad de tipo **Dominio**: `bioislasgourmet.es`.
3. Google da un registro **TXT**: crearlo en StackCP (Manage DNS → TXT, nombre `@`). Es la opción recomendada.
   - Alternativa: propiedad de tipo «Prefijo de URL» con verificación por etiqueta HTML. Copiar solo el código de `content="…"` en `gscVerification` de `src/lib/site.ts`.
4. **Sitemaps** → enviar `https://bioislasgourmet.es/sitemap.xml`.
5. **Inspección de URL** → pedir indexación de `/` y `/proveedores/balfego/`.
