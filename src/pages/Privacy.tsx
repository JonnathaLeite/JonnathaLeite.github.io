import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/layout/Container';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { site } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useLocale } from '@/hooks/useLocale';

interface PrivacySection {
  title: string;
  body: string[];
  link?: { label: string; href: string };
}

export default function Privacy() {
  const { t } = useTranslation(['privacy', 'common']);
  const locale = useLocale();
  const sections = t('sections', { returnObjects: true }) as PrivacySection[];
  const summary = t('summary', { returnObjects: true }) as string[];
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(site.privacyUpdatedAt),
  );

  useDocumentMeta({
    title: t('common:meta.privacyTitle'),
    description: t('common:meta.privacyDescription'),
    path: '/privacidade',
  });

  return (
    <article className="pt-32 pb-24">
      <Container className="max-w-3xl">
        <p className="text-subtle font-mono text-xs tracking-widest uppercase">{t('eyebrow')}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{t('title')}</h1>
        <p className="text-muted mt-5 text-lg text-pretty">{t('intro')}</p>
        <p className="text-subtle mt-3 font-mono text-xs">{t('updated', { date })}</p>

        <aside className="border-line bg-surface mt-10 rounded-2xl border p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <ShieldCheck size={18} aria-hidden className="text-ok" />
            {t('summaryTitle')}
          </h2>
          <ul className="text-muted mt-4 space-y-2 text-sm">
            {summary.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden className="text-ok">
                  ·
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-muted mt-3 leading-relaxed text-pretty">
                  {paragraph}
                </p>
              ))}
              {section.link && (
                <ExternalLink
                  href={section.link.href}
                  className="text-accent mt-3 inline-block text-sm underline-offset-4 hover:underline"
                >
                  {section.link.label}
                </ExternalLink>
              )}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
