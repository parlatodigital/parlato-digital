import { siteConfig } from "@/config/site";

export type ContactChannel = {
  id: "instagram" | "location" | "email" | "whatsapp";
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

/**
 * Monta a lista de canais de contato a partir de `siteConfig`.
 * E-mail e WhatsApp só entram na lista quando estiverem preenchidos.
 */
export function getContactChannels(): ContactChannel[] {
  const { contact, location } = siteConfig;
  const email = contact.email.trim();
  const whatsappDigits = contact.whatsapp.replace(/\D/g, "");

  const channels: ContactChannel[] = [
    {
      id: "instagram",
      label: "Instagram",
      value: contact.instagram.handle,
      href: contact.instagram.url,
      external: true,
    },
    { id: "location", label: "Localização", value: location },
  ];

  if (email) {
    channels.push({
      id: "email",
      label: "E-mail",
      value: email,
      href: `mailto:${email}`,
    });
  }

  if (whatsappDigits) {
    channels.push({
      id: "whatsapp",
      label: "WhatsApp",
      value: contact.whatsapp.trim(),
      href: `https://wa.me/${whatsappDigits}`,
      external: true,
    });
  }

  return channels;
}

/** Indica se ainda há canais de contato (e-mail/WhatsApp) por preencher. */
export function hasPendingChannels(): boolean {
  const { email, whatsapp } = siteConfig.contact;
  return !email.trim() || !whatsapp.replace(/\D/g, "");
}
