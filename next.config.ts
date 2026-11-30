import type { NextConfig } from "next";

// Exportación estática: genera HTML plano en /out, apto para cualquier hosting
// (GitHub Pages, StackCP, Apache...). Las URL terminan en "/" como pide el
// documento de SEO (/proveedores/balfego/).
// NEXT_PUBLIC_BASE_PATH="/bioislas" para publicar en GitHub Pages (subcarpeta).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
