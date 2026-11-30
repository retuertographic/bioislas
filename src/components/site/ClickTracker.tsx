"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Mide los clics en enlaces de llamada y de WhatsApp de toda la web. */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("click_llamar", { pagina: window.location.pathname });
      else if (href.includes("wa.me/")) track("click_whatsapp", { pagina: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
