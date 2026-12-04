import { site } from '@/config/site';
import { emailLink, whatsappLink } from '@/lib/contact';

export type ChannelKey = 'whatsapp' | 'email' | 'github' | 'linkedin';

export interface Channel {
  key: ChannelKey;
  href: string;
  display: string;
}

/** Canais configurados em site.ts; os que estiverem vazios não aparecem. */
export function availableChannels(message: string): Channel[] {
  const channels: Array<Channel | null> = [
    site.whatsapp
      ? { key: 'whatsapp', href: whatsappLink(site.whatsapp, message), display: site.whatsapp }
      : null,
    site.email ? { key: 'email', href: emailLink(site.email), display: site.email } : null,
    site.github
      ? {
          key: 'github',
          href: site.github,
          display: site.github.replace(/^https?:\/\/(www\.)?/, ''),
        }
      : null,
    site.linkedin
      ? {
          key: 'linkedin',
          href: site.linkedin,
          display: site.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
        }
      : null,
  ];
  return channels.filter((channel): channel is Channel => channel !== null);
}
