import { Mail, MessageCircle } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import type { ChannelKey } from './contactChannels';

export function ChannelIcon({ channel, size = 16 }: { channel: ChannelKey; size?: number }) {
  switch (channel) {
    case 'whatsapp':
      return <MessageCircle size={size} aria-hidden />;
    case 'email':
      return <Mail size={size} aria-hidden />;
    case 'github':
      return <GitHubIcon size={size} />;
    case 'linkedin':
      return <LinkedInIcon size={size} />;
  }
}
