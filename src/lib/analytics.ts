import { site } from "./site";

type Params = Record<string, string | number>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Registra un evento. Siempre lo deja en dataLayer (útil para un CRM o GTM)
 * y lo envía a Google Analytics 4 solo si el usuario aceptó las cookies de
 * análisis y GA4 está cargado.
 */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
}

let gaLoaded = false;

/** Carga GA4. Se llama únicamente tras el consentimiento de análisis. */
export function loadGa4() {
  if (gaLoaded || !site.ga4Id || typeof window === "undefined") return;
  gaLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", site.ga4Id, { anonymize_ip: true });
}
