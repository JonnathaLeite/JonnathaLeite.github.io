import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { Container } from '@/components/layout/Container';
import { buttonClasses } from '@/components/ui/button';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { pageTitle } from '@/lib/seo';

export default function NotFound({ projectMissing = false }: { projectMissing?: boolean }) {
  const { t } = useTranslation(['common', 'projects']);
  const location = useLocation();
  const title = projectMissing ? t('projects:case.notFoundTitle') : t('notFound.title');
  const text = projectMissing ? t('projects:case.notFoundText') : t('notFound.text');

  useDocumentMeta({
    title: pageTitle(t('notFound.title')),
    description: text,
    path: location.pathname,
    noindex: true,
  });

  return (
    <section className="grid min-h-[70dvh] place-items-center pt-28 pb-20">
      <Container className="flex flex-col items-center text-center">
        <p className="text-accent font-mono text-sm">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="text-muted mt-4 max-w-md">{text}</p>
        <Link to="/" className={buttonClasses('primary', 'md', 'mt-10')}>
          <ArrowLeft size={16} aria-hidden />
          {t('notFound.back')}
        </Link>
      </Container>
    </section>
  );
}
