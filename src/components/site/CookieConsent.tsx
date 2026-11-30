"use client";

import Script from "next/script";
import { useEffect } from "react";
import { withBase } from "@/lib/base";
import { loadGa4 } from "@/lib/analytics";

/**
 * Banner y panel de preferencias de cookies mediante un script de terceros:
 * CookieConsent v3 (orestbida, MIT) servido desde jsDelivr.
 * Cumple RGPD/LSSI y la Guía de cookies de la AEPD: aceptar y rechazar al mismo
 * nivel, nada no necesario se carga sin consentimiento, y el usuario puede
 * cambiar su elección en cualquier momento ("Configurar cookies" en el pie).
 *
 * Para activar analítica, añade el script con:
 *   <script type="text/plain" data-category="analytics" ...>
 * y se ejecutará solo si el usuario acepta esa categoría.
 */

const CC_VERSION = "3.1.0";
export const COOKIECONSENT_CSS = `https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@${CC_VERSION}/dist/cookieconsent.css`;
const COOKIECONSENT_JS = `https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@${CC_VERSION}/dist/cookieconsent.umd.js`;

type CookieConsentApi = {
  run: (config: unknown) => Promise<void>;
  showPreferences: () => void;
  acceptedCategory: (category: string) => boolean;
};

declare global {
  interface Window {
    CookieConsent?: CookieConsentApi;
    dataLayer?: unknown[];
  }
}

let started = false;

function runConsent() {
  if (started || !window.CookieConsent) return;
  started = true;
  const maybeLoadAnalytics = () => {
    if (window.CookieConsent?.acceptedCategory("analytics")) loadGa4();
  };
  window.CookieConsent.run({
    onConsent: maybeLoadAnalytics,
    onChange: maybeLoadAnalytics,
    guiOptions: {
      consentModal: { layout: "box wide", position: "bottom left", equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: "box", equalWeightButtons: true, flipButtons: false },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        autoClear: { cookies: [{ name: /^_ga/ }, { name: "_gid" }] },
      },
    },
    language: {
      default: "es",
      translations: {
        es: {
          consentModal: {
            title: "Usamos cookies",
            description:
              "Usamos cookies técnicas, necesarias para que la web funcione, y, solo si nos das permiso, cookies de análisis para saber cómo se usa y mejorarla. Puedes aceptarlas, rechazarlas o elegir cuáles permites.",
            acceptAllBtn: "Aceptar todas",
            acceptNecessaryBtn: "Rechazar",
            showPreferencesBtn: "Configurar",
            footer:
              `<a href="${withBase("/cookies/")}">Política de cookies</a> <a href="${withBase("/privacidad/")}">Privacidad</a>`,
          },
          preferencesModal: {
            title: "Preferencias de cookies",
            acceptAllBtn: "Aceptar todas",
            acceptNecessaryBtn: "Rechazar todas",
            savePreferencesBtn: "Guardar preferencias",
            closeIconLabel: "Cerrar",
            sections: [
              {
                description:
                  "Elige qué cookies permites. Puedes cambiar tu elección cuando quieras desde «Configurar cookies», en el pie de la web.",
              },
              {
                title: "Cookies técnicas",
                description:
                  "Necesarias para el funcionamiento de la web y para recordar tus preferencias de cookies. No se pueden desactivar.",
                linkedCategory: "necessary",
              },
              {
                title: "Cookies de análisis",
                description:
                  "Nos ayudan a entender cómo se usa la web (páginas visitadas, clics en las webs de los proveedores) de forma agregada.",
                linkedCategory: "analytics",
              },
              {
                title: "Más información",
                description: `Consulta nuestra <a href="${withBase("/cookies/")}">Política de cookies</a>.`,
              },
            ],
          },
        },
      },
    },
  });
}

export function CookieConsent() {
  // Respaldo por si el script ya estaba en caché y onLoad no se dispara.
  useEffect(() => {
    if (window.CookieConsent) runConsent();
  }, []);
  return <Script src={COOKIECONSENT_JS} strategy="afterInteractive" onLoad={runConsent} />;
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.CookieConsent?.showPreferences()}
    >
      Configurar cookies
    </button>
  );
}
