import type { NextConfig } from "next";

// Exportación estática: genera HTML plano en /out, apto para cualquier hosting
// (GitHub Pages, StackCP, Apache...). Las URL terminan en "/" como pide el
// documento de SEO (/proveedores/balfego/).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
