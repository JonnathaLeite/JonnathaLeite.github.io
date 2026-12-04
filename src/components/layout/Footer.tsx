import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { buttonClasses } from '@/components/ui/button';
import { ChannelIcon } from './ChannelIcon';
import { Container } from './Container';
import { availableChannels } from './contactChannels';
import { Logo } from './Logo';
import { NAV_ITEMS } from './navigation';

export function Footer() {
  const { t } = useTranslation();
  const channels = availableChannels(t('cta.contactMessage'));
  const year = new Date().getFullYear();

  return (
    <footer className="border-line border-t">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="text-muted max-w-xs text-sm">{t('brand.tagline')}</p>
        </div>

        <nav aria-label={t('nav.label')}>
          <ul className="space-y-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  to={{ pathname: '/', hash: `#${item.hash}` }}
                  className="text-muted hover:text-fg transition-colors"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacidade" className="text-muted hover:text-fg transition-colors">
                {t('footer.privacy')}
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="space-y-2.5 text-sm">
          {channels.map((channel) => (
            <li key={channel.key}>
              <ExternalLink
                href={channel.href}
                className="text-muted hover:text-fg inline-flex items-center gap-2.5 transition-colors"
              >
                <ChannelIcon channel={channel.key} />
                {t(`channels.${channel.key}`)}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="border-line text-subtle flex flex-col-reverse items-start justify-between gap-4 border-t py-6 text-xs sm:flex-row sm:items-center">
        <p>{t('footer.rights', { year })}</p>
        <a
          href="#topo"
          className={buttonClasses('ghost', 'sm', 'h-8 px-3 text-xs')}
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0 });
          }}
        >
          {t('footer.backToTop')}
          <ArrowUp size={14} aria-hidden />
        </a>
      </Container>
    </footer>
  );
}
