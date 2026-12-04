import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Container } from '@/components/layout/Container';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { LEGAL_PAGES, type LegalDocument } from '@/config/legal';
import { site } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useLocale } from '@/hooks/useLocale';
import { pageTitle } from '@/lib/seo';

interface LegalSection {
  title: string;
  body?: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  note?: string[];
  links?: Array<{ label: string; href: string }>;
}

const linkClass = 'text-accent text-sm font-medium underline-offset-4 hover:underline';

function SectionLink({ label, href }: { label: string; href: string }) {
  return href.startsWith('/') ? (
    <Link to={href} className={linkClass}>
      {label}
    </Link>
  ) : (
    <ExternalLink href={href} className={linkClass}>
      {label}
    </ExternalLink>
  );
}

function Paragraphs({ items }: { items?: string[] }) {
  return items?.map((text) => (
    <p key={text} className="text-muted mt-3 leading-relaxed text-pretty">
      {text}
    </p>
  ));
}

function Identity() {
  const { t } = useTranslation('legal');
  const rows = [
    [t('identity.owner'), site.owner],
    [t('identity.brand'), site.name],
    [t('identity.document'), site.document],
    [t('identity.city'), site.city],
    [t('identity.email'), site.email],
  ].filter(([, value]) => value);

  return (
    <dl className="border-line mt-8 grid gap-x-8 gap-y-3 rounded-2xl border p-6 text-sm sm:grid-cols-[auto_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-subtle">{label}</dt>
          <dd className="font-medium break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LegalPage({ document }: { document: LegalDocument }) {
  const { t } = useTranslation('legal');
  const locale = useLocale();
  const prefix = `documents.${document}` as const;
  const sections = t(`${prefix}.sections`, { returnObjects: true }) as LegalSection[];
  const summary = t(`${prefix}.summary`, { returnObjects: true }) as string[];
  const path = LEGAL_PAGES.find((page) => page.document === document)!.path;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(site.legalUpdatedAt),
  );

  useDocumentMeta({
    title: pageTitle(t(`${prefix}.title`)),
    description: t(`${prefix}.description`),
    path,
  });

  return (
    <article className="pt-32 pb-24" data-testid={`legal-${document}`}>
      <Container className="max-w-3xl">
        <p className="text-subtle font-mono text-xs tracking-widest uppercase">{t('eyebrow')}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          {t(`${prefix}.title`)}
        </h1>
        <p className="text-muted mt-5 text-lg text-pretty">{t(`${prefix}.intro`)}</p>
        <p className="text-subtle mt-3 font-mono text-xs">{t('updated', { date })}</p>
        <p className="text-subtle mt-1 text-xs">{t('translationNote')}</p>

        <Identity />

        <aside className="border-line bg-surface mt-6 rounded-2xl border p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <ShieldCheck size={18} aria-hidden className="text-ok" />
            {t('summaryTitle')}
          </h2>
          <ul className="text-muted marker:text-ok mt-4 list-disc space-y-2 pl-5 text-sm">
            {summary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
              <Paragraphs items={section.body} />
              {section.list && (
                <ul className="text-muted mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="border-line mt-4 overflow-x-auto rounded-xl border">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-surface-2">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={header} scope="col" className="px-4 py-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-line divide-y">
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, index) =>
                            index === 0 ? (
                              <th
                                key={index}
                                scope="row"
                                className="px-4 py-3 align-top font-medium"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td key={index} className="text-muted px-4 py-3 align-top">
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <Paragraphs items={section.note} />
              {section.links && (
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {section.links.map((link) => (
                    <SectionLink key={link.href} {...link} />
                  ))}
                </p>
              )}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
