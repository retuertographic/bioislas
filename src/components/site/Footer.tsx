import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { EmailLink, PhoneLink } from "./ContactBits";
import { CookieSettingsButton } from "./CookieConsent";
import { legalNav, mainNav, site } from "@/lib/site";
import { ShareButtons } from "./ShareButtons";

const linkCls = "underline-offset-4 hover:text-brand-soft hover:underline";

export function Footer() {
  const year = new Date().getFullYear();
  const { comercial, logistica } = site.contacts;
  return (
    <footer className="mt-auto bg-carbon text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-16">
        <div>
          <Link href="/" className="inline-block">
            <Logo inverted decorative className="w-36" />
            <span className="sr-only">Bioislas Gourmet, ir a inicio</span>
          </Link>
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-mist">
            <strong className="font-semibold text-white">{site.name}.</strong> {site.tagline}
          </p>
          <nav aria-label="Pie de página" className="mt-6">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {[comercial, logistica].map((c) => (
          <div key={c.label}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-brand-soft">{c.label}</h2>
            <p className="mt-3 text-sm text-mist">{c.description}</p>
            <ul className="mt-4 space-y-2 text-[0.95rem]">
              <li>
                <PhoneLink channel={c} linkClassName={linkCls} />
              </li>
              <li>
                <EmailLink channel={c} linkClassName={linkCls} />
              </li>
            </ul>
            {c === logistica && (
              <ul className="mt-6 space-y-2 text-sm text-mist">
                <li className="flex gap-2">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <span>
                    {site.address.street}, {site.address.postalCode} {site.address.locality} ({site.region})
                  </span>
                </li>
                <li className="flex gap-2">
                  <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <span>{site.hours}</span>
                </li>
              </ul>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-site py-6">
          <ShareButtons
            tone="dark"
            size="sm"
            label="Comparte esta página"
            text="Bioislas Gourmet · El producto adecuado, en el momento necesario."
          />
        </div>
      </div>
      <div className="bg-ink">
        <div className="container-site flex flex-col gap-4 py-6 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <nav aria-label="Información legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={`${linkCls} cursor-pointer`} />
              </li>
            </ul>
          </nav>
          <p>
            © {year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
