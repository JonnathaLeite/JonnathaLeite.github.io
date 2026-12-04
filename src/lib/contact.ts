import { site, type SiteConfig } from '@/config/site';

export type ChannelKey = 'whatsapp' | 'email' | 'github' | 'linkedin';

export interface ContactLink {
  channel: ChannelKey;
  href: string;
}

export function whatsappLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function emailLink(address: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${address}${query ? `?${query}` : ''}`;
}

/** Canais preenchidos em site.ts, na ordem de preferência; os vazios ficam de fora. */
export function contactChannels(
  message: string,
  config: Pick<SiteConfig, 'whatsapp' | 'email' | 'github' | 'linkedin'> = site,
): ContactLink[] {
  const channels: ContactLink[] = [];
  if (config.whatsapp)
    channels.push({ channel: 'whatsapp', href: whatsappLink(config.whatsapp, message) });
  if (config.email) channels.push({ channel: 'email', href: emailLink(config.email) });
  if (config.github) channels.push({ channel: 'github', href: config.github });
  if (config.linkedin) channels.push({ channel: 'linkedin', href: config.linkedin });
  return channels;
}

/** Melhor canal para iniciar uma conversa, com a mensagem preenchida: WhatsApp, e-mail ou GitHub. */
export function primaryContact(
  message: string,
  subject: string,
  config: Pick<SiteConfig, 'whatsapp' | 'email' | 'github'> = site,
): ContactLink {
  if (config.whatsapp) return { channel: 'whatsapp', href: whatsappLink(config.whatsapp, message) };
  if (config.email) return { channel: 'email', href: emailLink(config.email, subject, message) };
  return { channel: 'github', href: config.github };
}
