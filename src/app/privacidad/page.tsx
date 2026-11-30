import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, TableWrap } from "@/components/site/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacidad y protección de datos · Bioislas Gourmet",
  description:
    "Cómo trata Bioislas Gourmet tus datos personales y cómo ejercer tus derechos (RGPD y LOPDGDD).",
  path: "/privacidad/",
});

export default function PrivacidadPage() {
  const l = site.legal;
  return (
    <LegalPage title="Privacidad y protección de datos" slug="privacidad" updated="noviembre de 2026">
      <p>
        Esta política explica cómo tratamos los datos personales que nos facilitas a través de esta web, conforme al
        Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de
        los derechos digitales (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {l.company}</li>
        <li>CIF: {l.cif}</li>
        <li>Dirección: {l.address}</li>
        <li>Correo para protección de datos: {l.email}</li>
      </ul>

      <h2>2. Qué datos tratamos y para qué</h2>
      <TableWrap label="Tratamientos de datos">
      <table className="min-w-[36rem]">
        <caption className="sr-only">Tratamientos de datos</caption>
        <thead>
          <tr>
            <th scope="col">Tratamiento</th>
            <th scope="col">Datos</th>
            <th scope="col">Finalidad</th>
            <th scope="col">Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Formularios de contacto y de cada proveedor (enviados por WhatsApp)</td>
            <td>Nombre, establecimiento, teléfono, correo, proveedor de interés y mensaje</td>
            <td>Responder a tu solicitud y enviarte la información y condiciones que pides</td>
            <td>Consentimiento (art. 6.1.a RGPD) y medidas precontractuales (art. 6.1.b)</td>
          </tr>
          <tr>
            <td>Relación comercial</td>
            <td>Datos de contacto profesional</td>
            <td>Gestionar pedidos, entregas y la relación con clientes</td>
            <td>Ejecución de contrato (art. 6.1.b RGPD)</td>
          </tr>
          <tr>
            <td>Cookies de análisis (si las aceptas)</td>
            <td>Datos de navegación anónimos o seudonimizados</td>
            <td>Medir el uso de la web y mejorarla</td>
            <td>Consentimiento (art. 6.1.a RGPD)</td>
          </tr>
        </tbody>
      </table>
      </TableWrap>
      <p>No tomamos decisiones automatizadas ni elaboramos perfiles con tus datos.</p>

      <h2>3. Cuánto tiempo los conservamos</h2>
      <p>
        Los datos de las solicitudes se conservan el tiempo necesario para responderlas y, como máximo, un año si no
        se inicia una relación comercial. Los datos de clientes se conservan mientras dure la relación y, después,
        durante los plazos legales exigibles (fiscales y mercantiles).
      </p>

      <h2>4. A quién se comunican</h2>
      <p>
        No cedemos tus datos a terceros salvo obligación legal. Pueden acceder a ellos proveedores que nos prestan
        servicios (alojamiento web, correo electrónico, gestión de formularios), con los que tenemos firmados los
        contratos de encargo de tratamiento exigidos por el RGPD. Si alguno de ellos está fuera del Espacio Económico
        Europeo, lo hará con las garantías adecuadas (cláusulas contractuales tipo o decisión de adecuación).
      </p>
      <p>
        Al enviar un formulario se abre WhatsApp con tu mensaje ya escrito. Si lo envías, el mensaje viaja a través
        de WhatsApp, servicio de WhatsApp Ireland Ltd. (grupo Meta), sujeto a su propia política de privacidad. Si
        prefieres no usar WhatsApp, puedes escribirnos por correo electrónico.
      </p>

      <h2>5. Tus derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y
        portabilidad, y retirar tu consentimiento en cualquier momento, escribiendo a {l.email} e indicando el
        derecho que quieres ejercer. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la
        Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener">
          www.aepd.es<span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        ).
      </p>

      <h2>6. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a pérdida, uso indebido o
        acceso no autorizado. La web se sirve mediante conexión cifrada (HTTPS).
      </p>

      <h2>7. Cookies</h2>
      <p>
        Puedes consultar el uso de cookies en nuestra <Link href="/cookies/">Política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
