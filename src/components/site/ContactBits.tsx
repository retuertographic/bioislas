import { Mail, Phone } from "lucide-react";
import { isPending, type ContactChannel } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { channel: ContactChannel; className?: string; linkClassName?: string };

/** Teléfono: enlace tel: cuando el número está confirmado; texto si sigue pendiente. */
export function PhoneLink({ channel, className, linkClassName }: Props) {
  const content = (
    <>
      <Phone aria-hidden="true" className="size-4 shrink-0" />
      <span>{channel.phoneDisplay}</span>
    </>
  );
  if (!channel.tel) {
    return <span className={cn("inline-flex items-center gap-2", className)}>{content}</span>;
  }
  return (
    <a
      href={`tel:${channel.tel}`}
      className={cn("inline-flex items-center gap-2", className, linkClassName)}
      aria-label={`Llamar a ${channel.label}: ${channel.phoneDisplay}`}
    >
      {content}
    </a>
  );
}

export function EmailLink({ channel, className, linkClassName }: Props) {
  const content = (
    <>
      <Mail aria-hidden="true" className="size-4 shrink-0" />
      <span className="break-all">{channel.email}</span>
    </>
  );
  if (isPending(channel.email)) {
    return <span className={cn("inline-flex items-center gap-2", className)}>{content}</span>;
  }
  return (
    <a href={`mailto:${channel.email}`} className={cn("inline-flex items-center gap-2", className, linkClassName)}>
      {content}
    </a>
  );
}
