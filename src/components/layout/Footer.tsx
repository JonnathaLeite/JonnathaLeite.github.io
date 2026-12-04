import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { buttonClasses } from '@/components/ui/button';
import { LEGAL_PAGES } from '@/config/legal';
import { contactChannels } from '@/lib/contact';
import { ChannelIcon } from '@/components/ui/ChannelIcon';
import { Container } from './Container';
import { Logo } from './Logo';
import { NAV_ITEMS } from './navigation';

export function Footer() {
  const { t } = useTranslation(['common', 'legal']);
  const channels = contactChannels(t('cta.contactMessage'));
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
          </ul>
        </nav>

        <ul className="space-y-2.5 text-sm">
          {channels.map((link) => (
            <li key={link.channel}>
              <ExternalLink
                href={link.href}
                className="text-muted hover:text-fg inline-flex items-center gap-2.5 transition-colors"
              >
                <ChannelIcon channel={link.channel} />
                {t(`channels.${link.channel}`)}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="border-line text-subtle flex flex-col-reverse items-start justify-between gap-4 border-t py-6 text-xs sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p>{t('footer.rights', { year })}</p>
          <nav aria-label={t('footer.legal')}>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {LEGAL_PAGES.map(({ document, path }) => (
                <li key={document}>
                  <Link to={path} className="hover:text-fg transition-colors">
                    {t(`legal:documents.${document}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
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
