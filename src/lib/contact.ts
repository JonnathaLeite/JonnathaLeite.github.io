import { site } from '@/config/site';

export type ContactChannel = 'whatsapp' | 'email' | 'github';

export interface ContactLink {
  channel: ContactChannel;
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

/** Melhor canal disponível para iniciar uma conversa: WhatsApp, depois e-mail, depois GitHub. */
export function primaryContact(
  message: string,
  subject: string,
  config: Pick<typeof site, 'whatsapp' | 'email' | 'github'> = site,
): ContactLink {
  if (config.whatsapp) return { channel: 'whatsapp', href: whatsappLink(config.whatsapp, message) };
  if (config.email) return { channel: 'email', href: emailLink(config.email, subject, message) };
  return { channel: 'github', href: config.github };
}
