import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, TableWrap } from "@/components/site/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Portal de Transparencia · Bioislas Gourmet",
  description:
    "Información institucional, económica y de ayudas públicas de Bioislas Gourmet.",
  path: "/portal-transparencia/",
});

export default function TransparenciaPage() {
  const l = site.legal;
  return (
    <LegalPage title="Portal de Transparencia" slug="portal-transparencia" updated="noviembre de 2026">
      <p>
        En este portal publicamos la información que exige la normativa de transparencia aplicable a las entidades
        privadas que reciben ayudas o subvenciones públicas (Ley 19/2013, de 9 de diciembre, de transparencia, acceso
        a la información pública y buen gobierno, y Ley 12/2014, de 26 de diciembre, de transparencia y de acceso a
        la información pública de Canarias).
      </p>

      <h2>1. Información institucional y organizativa</h2>
      <ul>
        <li>Denominación: {l.company}</li>
        <li>CIF: {l.cif}</li>
        <li>Domicilio social: {l.address}</li>
        <li>Actividad: distribución de producto alimentario de alta gama para hostelería en Canarias.</li>
        <li>Órgano de administración: [Administrador/es]</li>
      </ul>

      <h2>2. Subvenciones y ayudas públicas</h2>
      <TableWrap label="Subvenciones y ayudas públicas">
      <table className="min-w-[36rem]">
        <caption className="sr-only">Subvenciones y ayudas públicas recibidas</caption>
        <thead>
          <tr>
            <th scope="col">Año</th>
            <th scope="col">Organismo</th>
            <th scope="col">Objeto</th>
            <th scope="col">Importe</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>[Año]</td>
            <td>[Organismo concedente]</td>
            <td>[Finalidad de la ayuda]</td>
            <td>[Importe] €</td>
          </tr>
        </tbody>
      </table>
      </TableWrap>

      <h2>3. Contratos y convenios con administraciones públicas</h2>
      <p>[Relación de contratos o convenios, o indicación de que no existen.]</p>

      <h2>4. Información económica</h2>
      <p>[Cuentas anuales o información presupuestaria exigible, cuando proceda.]</p>

      <h2>5. Retribuciones de los órganos de dirección</h2>
      <p>[Información exigible, cuando proceda.]</p>

      <h2>6. Contacto</h2>
      <p>
        Para cualquier consulta sobre este portal, escríbenos a {l.email} o usa nuestro{" "}
        <Link href="/contacto/">formulario de contacto</Link>.
      </p>
    </LegalPage>
  );
}
