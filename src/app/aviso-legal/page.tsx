import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Aviso legal · Bioislas Gourmet",
  description:
    "Aviso legal de bioislasgourmet.es: titular, condiciones de uso y propiedad intelectual.",
  path: "/aviso-legal/",
});

export default function AvisoLegalPage() {
  const l = site.legal;
  return (
    <LegalPage title="Aviso legal" slug="aviso-legal" updated="noviembre de 2026">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
      </p>
      <ul>
        <li>Titular: {l.company} (en adelante, «{site.name}»)</li>
        <li>CIF: {l.cif}</li>
        <li>Domicilio: {l.address}</li>
        <li>Inscripción registral: {l.registry}</li>
        <li>Correo electrónico: {l.email}</li>
        <li>Sitio web: {site.url.replace("https://", "")}</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web es la web corporativa de {site.name}. Presenta a la empresa y a las casas proveedoras con las
        que trabaja, y permite a profesionales de la hostelería solicitar información. No es una tienda online: no
        se realizan ventas ni pagos a través de él.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso a la web es libre y gratuito, y atribuye la condición de usuario, que acepta este aviso legal. El
        usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas,
        contrarias a la buena fe o al orden público, ni para dañar los sistemas de {site.name} o de terceros.
      </p>

      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, diseño, logotipo, fotografías y código de esta web son propiedad de {site.name} o se usan con
        autorización de sus titulares. Las marcas y logotipos de las casas proveedoras (Balfegó, Premium Shellfish,
        Marufina, Amélie, BEHER e Iberdeli) pertenecen a sus respectivos titulares y se muestran solo para
        identificar los productos que distribuimos. Queda prohibida su reproducción, distribución o transformación
        sin autorización expresa.
      </p>

      <h2>5. Enlaces</h2>
      <p>
        La web incluye enlaces a las webs oficiales de los proveedores, que se abren en una pestaña nueva.{" "}
        {site.name} no controla esos sitios ni responde de sus contenidos o de sus políticas de privacidad y cookies.
      </p>

      <h2>6. Responsabilidad</h2>
      <p>
        {site.name} procura que la información publicada sea exacta y esté actualizada, pero no garantiza la
        ausencia de errores ni la disponibilidad continua de la web. La información sobre productos es orientativa:
        las condiciones comerciales se facilitan siempre de forma personalizada.
      </p>

      <h2>7. Protección de datos y cookies</h2>
      <p>
        El tratamiento de datos personales se explica en la <Link href="/privacidad/">Política de privacidad</Link> y
        el uso de cookies en la <Link href="/cookies/">Política de cookies</Link>.
      </p>

      <h2>8. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a
        los juzgados y tribunales que correspondan conforme a la normativa vigente.
      </p>
    </LegalPage>
  );
}
