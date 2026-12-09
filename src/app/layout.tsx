import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { COOKIECONSENT_CSS, CookieConsent } from "@/components/site/CookieConsent";
import { ClickTracker } from "@/components/site/ClickTracker";
import { site } from "@/lib/site";
import { OG_LOGO } from "@/lib/seo";
import { isPreview, withBase } from "@/lib/base";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  ...(isPreview ? { robots: { index: false, follow: true } } : {}),
  ...(site.gscVerification ? { verification: { google: site.gscVerification } } : {}),
  title: {
    default: "Bioislas Gourmet · Producto de alta gama en Canarias",
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    images: [{ url: `${site.url}${OG_LOGO.path}`, width: 1200, height: 630, type: "image/jpeg", alt: OG_LOGO.alt }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: `${site.url}${OG_LOGO.path}`, alt: OG_LOGO.alt }],
  },
  icons: { icon: withBase("/icon.svg") },
};

export const viewport: Viewport = {
  themeColor: "#474945",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${cormorant.variable}`}>
      <head>
        <link rel="stylesheet" href={COOKIECONSENT_CSS} crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <CookieConsent />
        <ClickTracker />
      </body>
    </html>
  );
}
