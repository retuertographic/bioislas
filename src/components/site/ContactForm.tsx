"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { providers } from "@/lib/providers";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { WhatsAppIcon } from "./FloatingActions";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"nombre" | "establecimiento" | "telefono" | "correo" | "mensaje" | "privacidad", string>>;

type Props = {
  /** Proveedor ya indicado (formulario dentro de cada página de proveedor). */
  provider?: string;
  compact?: boolean;
  submitLabel?: string;
  className?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[+()\d\s.-]{9,}$/;

export function ContactForm({ provider, compact = false, submitLabel = "Enviar", className }: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [waUrl, setWaUrl] = useState("");

  const id = (name: string) => `${uid}-${name}`;

  function validate(data: FormData): Errors {
    const e: Errors = {};
    if (!String(data.get("nombre") ?? "").trim()) e.nombre = "Escribe tu nombre.";
    if (!compact && !String(data.get("establecimiento") ?? "").trim())
      e.establecimiento = "Indica el hotel o restaurante.";
    const tel = String(data.get("telefono") ?? "").trim();
    const mail = String(data.get("correo") ?? "").trim();
    if (!mail) e.correo = "Escribe tu correo electrónico.";
    else if (!emailRe.test(mail)) e.correo = "Revisa el correo: falta algún dato (ej. nombre@hotel.com).";
    if (tel && !phoneRe.test(tel)) e.telefono = "Revisa el teléfono: usa solo números (mínimo 9).";
    if (!String(data.get("mensaje") ?? "").trim()) e.mensaje = "Cuéntanos qué necesitas.";
    if (!data.get("privacidad")) e.privacidad = "Debes aceptar la política de privacidad para enviar.";
    return e;
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    if (data.get("web")) return; // honeypot anti-spam
    const e = validate(data);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const val = (k: string) => String(data.get(k) ?? "").trim();
    const payload = {
      proveedor: val("proveedor") || "General / varios",
      nombre: val("nombre"),
      establecimiento: val("establecimiento"),
      telefono: val("telefono"),
      correo: val("correo"),
      mensaje: val("mensaje"),
      origen: window.location.href,
    };

    // Mensaje de WhatsApp con todo lo que se ha rellenado en el formulario
    const lines = [
      "*Solicitud de información · Bioislas Gourmet*",
      "",
      `*Proveedor de interés:* ${payload.proveedor}`,
      `*Nombre:* ${payload.nombre}`,
      payload.establecimiento ? `*Establecimiento:* ${payload.establecimiento}` : null,
      payload.telefono ? `*Teléfono:* ${payload.telefono}` : null,
      `*Correo:* ${payload.correo}`,
      "",
      "*Mensaje:*",
      payload.mensaje,
      "",
      `_Enviado desde: ${payload.origen}_`,
    ].filter((l): l is string => l !== null);
    const url = whatsappUrl(lines.join("\n"));

    track("form_submit_whatsapp", { proveedor: payload.proveedor, pagina: window.location.pathname });

    // Copia opcional al CRM (p. ej. Chat CRM / Make) si se configura un webhook.
    if (site.crmWebhook) {
      fetch(site.crmWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, canal: "whatsapp" }),
        keepalive: true,
      }).catch(() => {});
    }

    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setWaUrl(url);
    setStatus("sent");
    form.reset();
  }


  const err = (name: keyof Errors) =>
    errors[name] ? (
      <p id={id(`${name}-err`)} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  const aria = (name: keyof Errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
  });

  if (status === "sent") {
    return (
      <div role="status" className={cn("rounded-3xl bg-paper p-8 text-center", className)}>
        <CheckCircle2 aria-hidden="true" className="mx-auto size-12 text-leaf" />
        <p className="mt-4 text-xl font-bold text-ink">Tu mensaje está listo en WhatsApp.</p>
        <p className="mt-2 text-carbon">Pulsa «Enviar» en WhatsApp y te contestamos en breve.</p>
        {waUrl && (
          <p className="mt-4">
            <a href={waUrl} target="_blank" rel="noopener" className="btn btn-primary">
              <WhatsAppIcon />
              Abrir WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        )}
        <button type="button" className="link-arrow mt-4 cursor-pointer" onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className={cn("grid gap-5", className)} aria-label={provider ? `Pedir información de ${provider}` : "Formulario de contacto"}>
      <p className="text-sm text-muted">
        Los campos marcados con <span aria-hidden="true">*</span>
        <span className="sr-only">asterisco</span> son obligatorios.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={id("nombre")}>
            Nombre <span aria-hidden="true">*</span>
          </label>
          <input id={id("nombre")} name="nombre" type="text" autoComplete="name" required {...aria("nombre")} />
          {err("nombre")}
        </div>
        {!compact && (
          <div className="field">
            <label htmlFor={id("establecimiento")}>
              Establecimiento <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("establecimiento")}
              name="establecimiento"
              type="text"
              autoComplete="organization"
              required
              {...aria("establecimiento")}
            />
            {err("establecimiento")}
          </div>
        )}
        <div className="field">
          <label htmlFor={id("telefono")}>Teléfono</label>
          <input id={id("telefono")} name="telefono" type="tel" autoComplete="tel" {...aria("telefono")} />
          {err("telefono")}
        </div>
        <div className="field">
          <label htmlFor={id("correo")}>
            Correo electrónico <span aria-hidden="true">*</span>
          </label>
          <input id={id("correo")} name="correo" type="email" autoComplete="email" required {...aria("correo")} />
          {err("correo")}
        </div>
        {compact && (
          <div className="field">
            <label htmlFor={id("establecimiento")}>Establecimiento</label>
            <input id={id("establecimiento")} name="establecimiento" type="text" autoComplete="organization" />
          </div>
        )}
        <div className={cn("field", !compact && "sm:col-span-2")}>
          <label htmlFor={id("proveedor")}>Proveedor de interés</label>
          <select id={id("proveedor")} name="proveedor" defaultValue={provider ?? ""}>
            <option value="">General / varios</option>
            {providers.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor={id("mensaje")}>
          Mensaje <span aria-hidden="true">*</span>
        </label>
        <textarea id={id("mensaje")} name="mensaje" rows={compact ? 4 : 5} required {...aria("mensaje")} />
        {err("mensaje")}
      </div>

      {/* Honeypot: oculto para personas, visible para bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("web")}>No rellenar</label>
        <input id={id("web")} name="web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id("privacidad")}
            name="privacidad"
            type="checkbox"
            required
            className="mt-1 size-5 shrink-0 accent-[#3b7d0c]"
            {...aria("privacidad")}
          />
          <label htmlFor={id("privacidad")} className="text-sm text-carbon">
            Acepto la{" "}
            <Link href="/privacidad/" className="font-semibold text-leaf underline underline-offset-2">
              política de privacidad
            </Link>{" "}
            <span aria-hidden="true">*</span>
          </label>
        </div>
        {err("privacidad")}
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Al enviar se abrirá WhatsApp con tu mensaje ya escrito. Responsable: {site.name}. Finalidad: responder a
          tu solicitud. Legitimación: tu consentimiento. Destinatarios: WhatsApp (Meta), como canal de envío; no se
          ceden datos salvo obligación legal. Derechos: acceso, rectificación, supresión y demás, como se explica en
          la política de privacidad.
        </p>
      </div>

      <div aria-live="polite" className="sr-only">
        {Object.keys(errors).length > 0 ? `Hay ${Object.keys(errors).length} campos por revisar.` : ""}
      </div>

      <div>
        <button type="submit" className="btn btn-primary">
          <WhatsAppIcon />
          {submitLabel}
          <span className="sr-only"> por WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
