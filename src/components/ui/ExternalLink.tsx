import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

interface ExternalLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'target' | 'rel'
> {
  href: string;
  children: ReactNode;
}

/** Link para fora do site: sempre em nova aba, sem acesso ao window.opener e sem referrer. */
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  const { t } = useTranslation();
  const opensNewTab = !props.href.startsWith('mailto:');
  return (
    <a {...props} {...(opensNewTab && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
      {opensNewTab && <span className="sr-only"> ({t('footer.externalHint')})</span>}
    </a>
  );
}
