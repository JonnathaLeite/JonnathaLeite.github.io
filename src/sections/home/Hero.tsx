import { m } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Container } from '@/components/layout/Container';
import { ContactButton } from '@/components/ui/ContactButton';
import { buttonClasses } from '@/components/ui/button';
import { site } from '@/config/site';
import { projects, usedCategories } from '@/data/projects';
import { cn } from '@/lib/cn';
import { rankedStack } from '@/lib/stack';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useTranslation(['home', 'common']);

  const stats = [
    { value: projects.length, label: t('hero.stats.projects') },
    { value: usedCategories().length, label: t('hero.stats.categories') },
    { value: rankedStack(projects).length, label: t('hero.stats.technologies') },
  ];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="bg-accent/15 pointer-events-none absolute -top-40 left-1/2 -z-10 h-[480px] w-[880px] -translate-x-1/2 rounded-full blur-3xl"
      />

      <Container>
        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="border-line bg-surface/80 text-muted inline-flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-3 text-xs font-medium backdrop-blur"
        >
          <span className="relative flex size-2">
            {site.available && (
              <span className="bg-ok absolute inline-flex size-full animate-ping rounded-full opacity-60" />
            )}
            <span
              className={cn(
                'relative inline-flex size-2 rounded-full',
                site.available ? 'bg-ok' : 'bg-subtle',
              )}
            />
          </span>
          {site.available
            ? t('common:availability.available')
            : t('common:availability.unavailable')}
        </m.div>

        <m.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease }}
          className="text-subtle mt-8 font-mono text-xs tracking-widest uppercase"
        >
          {t('hero.eyebrow')}
        </m.p>

        <m.h1
          id="hero-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-4 max-w-4xl text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-7xl"
        >
          {t('hero.titleStart')}{' '}
          <span className="from-accent bg-gradient-to-r to-fuchsia-500 bg-clip-text text-transparent dark:to-fuchsia-400">
            {t('hero.titleHighlight')}
          </span>{' '}
          {t('hero.titleEnd')}
        </m.h1>

        <m.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease }}
          className="text-muted mt-6 max-w-2xl text-lg text-pretty sm:text-xl"
        >
          {t('hero.subtitle')}
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <ContactButton
            label={t('common:cta.startProject')}
            message={t('common:cta.contactMessage')}
            subject={t('common:cta.contactSubject')}
          />
          <Link to={{ hash: '#projetos' }} className={buttonClasses('secondary')}>
            {t('common:cta.viewProjects')}
            <ArrowDown
              size={16}
              aria-hidden
              className="transition-transform group-hover:translate-y-0.5"
            />
          </Link>
        </m.div>

        <m.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="divide-line border-line mt-20 grid max-w-2xl grid-cols-3 divide-x border-y"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end px-4 py-5 first:pl-0 sm:px-6"
            >
              <dt className="text-muted mt-1 text-xs sm:text-sm">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </m.dl>
      </Container>
    </section>
  );
}
