import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Versión para fondos oscuros: aro y "GOURMET" en claro. */
  inverted?: boolean;
  title?: string;
  /** Oculto a lectores de pantalla (cuando el enlace ya tiene texto). */
  decorative?: boolean;
};

/**
 * Logotipo Bioislas Gourmet reconstruido en SVG a partir del manual de marca
 * (aro elíptico + BIO/ISLAS en verde + GOURMET). Sustituir por el vectorial
 * oficial cuando se reciba (pendiente en el documento del proyecto).
 */
const font = "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif";

export function Logo({ className, inverted = false, title = "Bioislas Gourmet", decorative = false }: LogoProps) {
  const dark = inverted ? "#E1E7DA" : "#474945";
  return (
    <svg
      viewBox="0 0 400 316"
      {...(decorative ? { "aria-hidden": true, focusable: "false" } : { role: "img", "aria-label": title })}
      className={cn("h-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill={dark}
        fillRule="evenodd"
        d="M148 3a147 155 0 1 0 0.01 0Z M160 7a133 143 0 1 0 0.01 0Z"
      />
      <g fill="#71D817" fontWeight="500" style={{ fontFamily: font }}>
        <text x="50" y="152" fontSize="160" textLength="244" lengthAdjust="spacingAndGlyphs">
          BIO
        </text>
        <text x="56" y="226" fontSize="100" textLength="212" lengthAdjust="spacingAndGlyphs">
          ISLAS
        </text>
      </g>
      <text
        x="62"
        y="268"
        fontSize="88"
        fontWeight="400"
        textLength="334"
        lengthAdjust="spacingAndGlyphs"
        fill={dark}
        style={{ fontFamily: font }}
      >
        GOURMET
      </text>
    </svg>
  );
}
