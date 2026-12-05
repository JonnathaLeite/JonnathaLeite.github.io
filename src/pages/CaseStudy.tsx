import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Lock } from 'lucide-react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { Container } from '@/components/layout/Container';
import { Gallery } from '@/components/projects/Gallery';
import { ProjectCover } from '@/components/projects/ProjectCover';
import { VideoEmbed } from '@/components/projects/VideoEmbed';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import { ContactButton } from '@/components/ui/ContactButton';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Reveal } from '@/components/ui/Reveal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tag } from '@/components/ui/Tag';
import { buttonClasses } from '@/components/ui/button';
import { adjacentProjects, demoUrl, getProject } from '@/data/projects';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useLocale } from '@/hooks/useLocale';
import { pageTitle } from '@/lib/seo';
import NotFound from './NotFound';

function Block({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="border-line grid gap-4 border-t py-12 md:grid-cols-[220px_1fr] md:gap-10">
        <h2 className="text-subtle flex items-baseline gap-3 font-mono text-xs tracking-widest uppercase">
          <span className="text-accent">{index}</span>
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </section>
    </Reveal>
  );
}

export default function CaseStudy() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound projectMissing />;
  return <CaseStudyContent slug={slug} />;
}

function TechBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-subtle font-mono text-xs tracking-widest uppercase">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function CaseStudyContent({ slug }: { slug: string }) {
  const { t } = useTranslation('projects');
  const locale = useLocale();
  const project = getProject(slug)!;
  const content = project.content[locale];
  const demo = demoUrl(project);
  const { previous, next } = adjacentProjects(slug);

  useDocumentMeta({
    title: pageTitle(content.title),
    description: content.summary,
    path: `/projetos/${project.slug}`,
    image: project.media.cover?.src,
    type: 'article',
  });

  const similarMessage = t('case.similarMessage', { project: content.title });
  const similarSubject = t('case.similarSubject', { project: content.title });
  const n = (value: number) => String(value).padStart(2, '0');

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <Container>
        <Link
          to={{ pathname: '/', hash: '#projetos' }}
          className="group text-muted hover:text-fg inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft
            size={16}
            aria-hidden
            className="transition-transform group-hover:-translate-x-0.5"
          />
          {t('case.back')}
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <StatusBadge status={project.status} />
            <p className="text-accent mt-6 text-sm font-medium">{content.banner}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
            <p className="text-muted mt-5 max-w-2xl text-lg text-pretty sm:text-xl">
              {content.summary}
            </p>
          </Reveal>

          <dl className="grid grid-cols-3 gap-6 text-sm lg:grid-cols-1 lg:gap-4 lg:text-right">
            <div>
              <dt className="text-subtle font-mono text-[11px] tracking-widest uppercase">
                {t('case.year')}
              </dt>
              <dd className="mt-1 font-medium">{project.year}</dd>
            </div>
            <div>
              <dt className="text-subtle font-mono text-[11px] tracking-widest uppercase">
                {t('case.category')}
              </dt>
              <dd className="mt-1 font-medium">{t(`categories.${project.category}`)}</dd>
            </div>
            <div>
              <dt className="text-subtle font-mono text-[11px] tracking-widest uppercase">
                {t('case.status')}
              </dt>
              <dd className="mt-1 font-medium">{t(`status.${project.status}`)}</dd>
            </div>
          </dl>
        </header>

        <div
          aria-label={t('case.actions')}
          role="group"
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <ContactButton
            label={t('case.similar')}
            message={similarMessage}
            subject={similarSubject}
          />
          {demo && (
            <ExternalLink href={demo} className={buttonClasses('secondary')}>
              {t('case.viewDemo')}
              <ArrowUpRight size={16} aria-hidden />
            </ExternalLink>
          )}
        </div>

        <Reveal className="border-line mt-14 aspect-[16/9] overflow-hidden rounded-2xl border sm:aspect-[16/8]">
          <ProjectCover project={project} eager />
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-14 max-w-3xl text-center text-xl leading-relaxed font-medium tracking-tight text-balance sm:text-2xl">
            {content.impact}
          </p>
        </Reveal>

        <div className="mt-16">
          <Block index={n(1)} title={t('case.overview')}>
            <p className="text-lg leading-relaxed text-pretty">{content.overview}</p>
          </Block>

          <Block index={n(2)} title={t('case.problem')}>
            <p className="text-muted leading-relaxed text-pretty">{content.problem}</p>
          </Block>

          <Block index={n(3)} title={t('case.audience')}>
            <p className="text-muted leading-relaxed text-pretty">{content.audience}</p>
          </Block>

          <Block index={n(4)} title={t('case.highlights')}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {content.highlights.map((item) => (
                <li
                  key={item}
                  className="border-line bg-surface flex gap-3 rounded-xl border p-4 text-sm leading-relaxed"
                >
                  <Check size={16} aria-hidden className="text-ok mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          <Block index={n(5)} title={t('case.gallery')}>
            {project.media.gallery.length > 0 ? (
              <Gallery images={project.media.gallery} locale={locale} />
            ) : (
              <p className="border-line text-muted rounded-xl border border-dashed px-6 py-10 text-center text-sm">
                {t('case.galleryPending')}
              </p>
            )}
          </Block>

          {project.media.video && (
            <Block index={n(6)} title={t('case.demo')}>
              <VideoEmbed src={project.media.video} title={content.title} />
            </Block>
          )}
        </div>

        <Reveal>
          <details
            className="group/tech border-line bg-surface/60 mt-4 rounded-2xl border"
            data-testid="tech-details"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-semibold tracking-tight">{t('case.technical')}</span>
                <span className="text-muted mt-1 block text-sm">{t('case.technicalHint')}</span>
              </span>
              <ChevronDown
                size={18}
                aria-hidden
                className="text-muted shrink-0 transition-transform group-open/tech:rotate-180"
              />
            </summary>
            <div className="border-line space-y-10 border-t p-6">
              <TechBlock title={t('case.architecture')}>
                <ol className="before:bg-line relative space-y-3 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:w-px">
                  {content.architecture.map((layer, layerIndex) => (
                    <li key={layer.name} className="relative flex gap-4">
                      <span className="border-line bg-bg text-accent z-10 grid size-10 shrink-0 place-items-center rounded-full border font-mono text-xs">
                        {layerIndex + 1}
                      </span>
                      <div className="border-line bg-surface flex-1 rounded-xl border p-4">
                        <h4 className="font-semibold tracking-tight">{layer.name}</h4>
                        <p className="text-muted mt-1 text-sm leading-relaxed">
                          {layer.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </TechBlock>

              <TechBlock title={t('case.decisions')}>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {content.decisions.map((decision) => (
                    <li
                      key={decision.title}
                      className="border-line bg-surface rounded-xl border p-5"
                    >
                      <h4 className="font-semibold tracking-tight">{decision.title}</h4>
                      <p className="text-muted mt-2 text-sm leading-relaxed">
                        {decision.rationale}
                      </p>
                    </li>
                  ))}
                </ul>
              </TechBlock>

              <TechBlock title={t('case.stack')}>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Tag className="px-2.5 py-1 text-xs">{tech}</Tag>
                    </li>
                  ))}
                </ul>
              </TechBlock>
              <div className="flex flex-wrap items-center gap-3">
                {project.links.repo ? (
                  <ExternalLink
                    href={project.links.repo}
                    className={buttonClasses('secondary', 'sm')}
                  >
                    <GitHubIcon size={16} />
                    {t('case.repo')}
                  </ExternalLink>
                ) : (
                  <span className="text-subtle inline-flex items-center gap-2 text-sm">
                    <Lock size={14} aria-hidden />
                    {t('case.privateRepo')}
                  </span>
                )}
              </div>
            </div>
          </details>
        </Reveal>

        <Reveal>
          <div className="border-line bg-surface mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 sm:flex-row sm:items-center">
            <p className="max-w-lg text-xl font-semibold tracking-tight text-balance">
              {t('case.similar')}
            </p>
            <ContactButton
              label={t('case.similar')}
              message={similarMessage}
              subject={similarSubject}
            />
          </div>
        </Reveal>

        {previous && next && previous.slug !== next.slug ? (
          <nav className="mt-12 grid gap-4 sm:grid-cols-2" aria-label={t('section.eyebrow')}>
            <AdjacentLink
              to={previous.slug}
              label={t('case.previous')}
              title={previous.content[locale].title}
              direction="prev"
            />
            <AdjacentLink
              to={next.slug}
              label={t('case.next')}
              title={next.content[locale].title}
              direction="next"
            />
          </nav>
        ) : next ? (
          <nav className="mt-12" aria-label={t('section.eyebrow')}>
            <AdjacentLink
              to={next.slug}
              label={t('case.next')}
              title={next.content[locale].title}
              direction="next"
            />
          </nav>
        ) : null}
      </Container>
    </article>
  );
}

interface AdjacentLinkProps {
  to: string;
  label: string;
  title: string;
  direction: 'prev' | 'next';
}

function AdjacentLink({ to, label, title, direction }: AdjacentLinkProps) {
  const Icon = direction === 'prev' ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={`/projetos/${to}`}
      className={`group border-line hover:border-fg/30 flex items-center gap-4 rounded-2xl border p-6 transition-colors ${direction === 'next' ? 'flex-row-reverse text-right' : ''}`}
    >
      <Icon
        size={18}
        aria-hidden
        className="text-muted shrink-0 transition-transform group-hover:scale-110"
      />
      <span>
        <span className="text-subtle block font-mono text-[11px] tracking-widest uppercase">
          {label}
        </span>
        <span className="mt-1 block font-semibold tracking-tight">{title}</span>
      </span>
    </Link>
  );
}
