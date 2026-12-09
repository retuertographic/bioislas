#!/usr/bin/env node
/**
 * Comprueba las vistas previas al compartir (Open Graph / Twitter Card) de la
 * web publicada, tal como las leen WhatsApp, Facebook, LinkedIn, Telegram o X.
 *
 * Uso:  node scripts/check-share-previews.mjs [URL base]
 *       (por defecto, https://bioislas.retuertographicdesign.com)
 *
 * Para cada página verifica: og:title, og:description, og:url (= la página),
 * og:image absolutas (foto de la página y/o logotipo) que responden 200, son JPEG,
 * miden 1200×630 y pesan < 300 KB, el logotipo como imagen de reserva,
 * y twitter:card = summary_large_image. Sale con código 1 si algo falla.
 */

const base = (process.argv[2] || "https://bioislas.retuertographicdesign.com").replace(/\/$/, "");
const pages = [
  "/",
  "/sobre-nosotros/",
  "/proveedores/",
  "/proveedores/balfego/",
  "/proveedores/premium-shellfish/",
  "/proveedores/marufina/",
  "/proveedores/amelie/",
  "/proveedores/beher/",
  "/proveedores/iberdeli/",
  "/contacto/",
  "/aviso-legal/",
  "/privacidad/",
  "/cookies/",
  "/portal-transparencia/",
];
const UA = "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php) WhatsApp/2";
const MAX_BYTES = 300 * 1024;

function meta(html, key) {
  const re = new RegExp(`<meta[^>]+(?:property|name)="${key}"[^>]+content="([^"]*)"`, "i");
  const m = html.match(re);
  return m ? m[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'") : "";
}

/** Lee ancho y alto de un JPEG (marcador SOF). */
function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

async function fetchWithRetry(url, tries = 3) {
  for (let t = 1; ; t++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA }, redirect: "follow" });
      if (res.ok || t >= tries) return res;
    } catch (e) {
      if (t >= tries) throw e;
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}

let failures = 0;
const rows = [];
for (const path of pages) {
  const url = `${base}${path}`;
  const errors = [];
  const res = await fetchWithRetry(url);
  const html = res.ok ? await res.text() : "";
  if (!res.ok) errors.push(`página ${res.status}`);

  const og = {
    title: meta(html, "og:title"),
    description: meta(html, "og:description"),
    url: meta(html, "og:url"),
    image: meta(html, "og:image"),
    card: meta(html, "twitter:card"),
  };
  if (!og.title) errors.push("falta og:title");
  if (!og.description) errors.push("falta og:description");
  if (og.url !== url) errors.push(`og:url distinto (${og.url || "vacío"})`);
  if (og.card !== "summary_large_image") errors.push(`twitter:card = ${og.card || "vacío"}`);

  // Todas las og:image: la foto de la página (si la tiene) y el logotipo de reserva.
  const images = [...html.matchAll(/<meta[^>]+property="og:image"[^>]+content="([^"]*)"/gi)].map((m) => m[1]);
  if (!images.length) errors.push("sin og:image");
  if (!images.some((u) => u.endsWith("/img/og/logo.jpg"))) errors.push("falta el logotipo como imagen de reserva");
  if (!/Bioislas Gourmet/.test(og.title)) errors.push("el título no incluye «Bioislas Gourmet»");
  const imgInfo = [];
  for (const src of images) {
    if (!/^https:\/\//.test(src)) {
      errors.push(`og:image no es una URL https absoluta (${src})`);
      continue;
    }
    const ir = await fetchWithRetry(src);
    const type = ir.headers.get("content-type") || "";
    const buf = Buffer.from(await ir.arrayBuffer());
    const size = jpegSize(buf);
    imgInfo.push(`${src.split("/").pop()}: ${ir.status} · ${size ? `${size.width}×${size.height}` : "?"} · ${Math.round(buf.length / 1024)} KB`);
    if (!ir.ok) errors.push(`imagen ${ir.status} (${src})`);
    if (!type.includes("image/jpeg")) errors.push(`imagen no es JPEG (${type})`);
    if (!size || size.width !== 1200 || size.height !== 630) errors.push(`imagen no mide 1200×630 (${src})`);
    if (buf.length > MAX_BYTES) errors.push(`imagen de más de 300 KB, WhatsApp podría no mostrarla (${src})`);
  }
  const img = imgInfo.join(" | ") || "—";

  if (errors.length) failures++;
  rows.push({ path, ok: errors.length === 0, title: og.title, image: images[0] || "—", img, errors });
}

for (const r of rows) {
  console.log(`${r.ok ? "✔" : "✘"} ${r.path}`);
  console.log(`    título: ${r.title}`);
  console.log(`    imágenes: ${r.img}`);
  for (const e of r.errors) console.log(`    ERROR: ${e}`);
}
console.log(`\n${rows.length - failures}/${rows.length} páginas con vista previa correcta en ${base}`);

// Resumen en JSON para generar el informe visual (opcional)
if (process.env.SHARE_REPORT_JSON) {
  const { writeFileSync } = await import("node:fs");
  const full = [];
  for (const path of pages) {
    const html = await (await fetchWithRetry(`${base}${path}`)).text();
    full.push({
      path,
      url: `${base}${path}`,
      title: meta(html, "og:title"),
      description: meta(html, "og:description"),
      image: meta(html, "og:image"),
      site: meta(html, "og:site_name"),
    });
  }
  writeFileSync(process.env.SHARE_REPORT_JSON, JSON.stringify(full, null, 2));
}

process.exit(failures ? 1 : 0);
