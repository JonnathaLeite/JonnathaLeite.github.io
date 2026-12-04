import { ArrowUpRight } from 'lucide-react';
import { ChannelIcon } from '@/components/layout/ChannelIcon';
import { primaryContact } from '@/lib/contact';
import { ExternalLink } from './ExternalLink';
import { buttonClasses, type ButtonVariant } from './button';

interface ContactButtonProps {
  label: string;
  message: string;
  subject: string;
  variant?: ButtonVariant;
  className?: string;
}

/** Abre o melhor canal configurado (WhatsApp, e-mail ou GitHub) com a mensagem já preenchida. */
export function ContactButton({
  label,
  message,
  subject,
  variant = 'primary',
  className,
}: ContactButtonProps) {
  const contact = primaryContact(message, subject);
  return (
    <ExternalLink
      href={contact.href}
      data-channel={contact.channel}
      className={buttonClasses(variant, 'md', className)}
    >
      <ChannelIcon channel={contact.channel} />
      {label}
      <ArrowUpRight
        size={16}
        aria-hidden
        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </ExternalLink>
  );
}
