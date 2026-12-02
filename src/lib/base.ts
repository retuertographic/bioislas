/**
 * Prefijo de ruta cuando la web se publica en una subcarpeta
 * (p. ej. GitHub Pages: https://usuario.github.io/bioislas/).
 * En el dominio definitivo queda vacío.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * true fuera del dominio definitivo del cliente (subcarpeta de GitHub Pages o
 * subdominio de la agencia): la web se marca como noindex para que Google
 * indexe solo bioislasgourmet.es.
 */
export const isPreview = basePath !== "" || process.env.NEXT_PUBLIC_NOINDEX === "1";

/** Añade el prefijo a una ruta absoluta de /public ("/img/..."). */
export function withBase(path: string): string {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}
