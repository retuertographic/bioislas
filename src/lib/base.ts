/**
 * Prefijo de ruta cuando la web se publica en una subcarpeta
 * (p. ej. GitHub Pages: https://usuario.github.io/bioislas/).
 * En el dominio definitivo queda vacío.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * true en la vista previa de GitHub Pages (subcarpeta): se marca como noindex
 * para que Google indexe solo el dominio definitivo.
 */
export const isPreview = basePath !== "";

/** Añade el prefijo a una ruta absoluta de /public ("/img/..."). */
export function withBase(path: string): string {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}
