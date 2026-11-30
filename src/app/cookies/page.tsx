import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, TableWrap } from "@/components/site/LegalPage";
import { CookieSettingsButton } from "@/components/site/CookieConsent";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Política de cookies · Bioislas Gourmet",
  description:
    "Qué cookies usa bioislasgourmet.es, para qué y cómo puedes configurarlas o retirar tu consentimiento.",
  path: "/cookies/",
});

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies" slug="cookies" updated="noviembre de 2026">
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información sobre tu
        visita. Esta política cumple el artículo 22.2 de la LSSI-CE, el RGPD y la Guía sobre el uso de las cookies de
        la Agencia Española de Protección de Datos.
      </p>

      <h2>2. Qué cookies usamos</h2>
      <TableWrap label="Cookies utilizadas">
      <table className="min-w-[36rem]">
        <caption className="sr-only">Cookies utilizadas en este sitio</caption>
        <thead>
          <tr>
            <th scope="col">Cookie</th>
            <th scope="col">Titular</th>
            <th scope="col">Tipo y finalidad</th>
            <th scope="col">Duración</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>cc_cookie</td>
            <td>{site.name} (propia)</td>
            <td>Técnica. Guarda tus preferencias de cookies para no volver a preguntarte.</td>
            <td>6 meses</td>
          </tr>
          <tr>
            <td>_ga, _ga_*</td>
            <td>Google (tercero)</td>
            <td>
              Análisis. Solo si se activa la analítica y la aceptas: mide de forma agregada las visitas y los clics a
              las webs de los proveedores.
            </td>
            <td>Hasta 2 años</td>
          </tr>
        </tbody>
      </table>
      </TableWrap>
      <p>
        Las cookies de análisis no se instalan hasta que das tu consentimiento. Rechazarlas no impide usar la web.
      </p>

      <h2>3. Cómo gestionar tus preferencias</h2>
      <p>
        Puedes aceptar, rechazar o configurar las cookies en el aviso que aparece en tu primera visita, y cambiar tu
        elección cuando quieras:
      </p>
      <p>
        <CookieSettingsButton className="btn btn-dark" />
      </p>
      <p>
        También puedes bloquear o borrar las cookies desde la configuración de tu navegador:{" "}
        <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener">
          Chrome<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        ,{" "}
        <a href="https://support.mozilla.org/es/kb/Borrar%20cookies" target="_blank" rel="noopener">
          Firefox<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        ,{" "}
        <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener">
          Safari<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>{" "}
        y{" "}
        <a
          href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
          target="_blank"
          rel="noopener"
        >
          Edge<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        .
      </p>

      <h2>4. Gestión del consentimiento</h2>
      <p>
        El aviso de cookies funciona con CookieConsent, un script de código abierto que se carga desde la red de
        distribución jsDelivr. No instala cookies de terceros.
      </p>

      <h2>5. Más información</h2>
      <p>
        Para saber cómo tratamos tus datos, consulta la <Link href="/privacidad/">Política de privacidad</Link>.
      </p>
    </LegalPage>
  );
}
