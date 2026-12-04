import type { LucideIcon } from 'lucide-react';
import { FlaskConical, Gauge, LayoutDashboard, WifiOff, Workflow } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { projects } from '@/data/projects';
import { cn } from '@/lib/cn';
import { rankedStack } from '@/lib/stack';

type ItemKey = 'management' | 'offline' | 'web' | 'automation' | 'quality';

const items: Array<{ key: ItemKey; icon: LucideIcon; className: string }> = [
  { key: 'management', icon: LayoutDashboard, className: 'md:col-span-4' },
  { key: 'offline', icon: WifiOff, className: 'md:col-span-2' },
  { key: 'web', icon: Gauge, className: 'md:col-span-2' },
  { key: 'automation', icon: Workflow, className: 'md:col-span-2' },
  { key: 'quality', icon: FlaskConical, className: 'md:col-span-2' },
];

const cardBase =
  'group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7';

export function Expertise() {
  const { t } = useTranslation('home');
  const stack = rankedStack(projects);

  return (
    <section aria-labelledby="especialidades-title" id="especialidades" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="especialidades-title"
          index="02"
          eyebrow={t('expertise.eyebrow')}
          title={t('expertise.title')}
          subtitle={t('expertise.subtitle')}
        />

        <ul className="mt-14 grid gap-4 md:grid-cols-6">
          {items.map(({ key, icon: Icon, className }, index) => (
            <li key={key} className={className}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className={cardBase}>
                  {key === 'management' && (
                    <div
                      aria-hidden
                      className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_100%_0%,#000,transparent)] opacity-50"
                    />
                  )}
                  <span className="border-line bg-surface-2 text-accent relative grid size-10 place-items-center rounded-xl border transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon size={18} aria-hidden />
                  </span>
                  <h3
                    className={cn(
                      'relative mt-6 font-semibold tracking-tight',
                      key === 'management' ? 'text-2xl' : 'text-lg',
                    )}
                  >
                    {t(`expertise.items.${key}.title`)}
                  </h3>
                  <p className="text-muted relative mt-2 max-w-md text-sm leading-relaxed">
                    {t(`expertise.items.${key}.text`)}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}

          <li className="md:col-span-6">
            <Reveal delay={0.25}>
              <article className={cn(cardBase, 'flex flex-col gap-5 md:flex-row md:items-center')}>
                <h3 className="text-subtle shrink-0 font-mono text-xs tracking-widest uppercase md:w-40">
                  {t('expertise.items.stack.title')}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <li key={tech}>
                      <Tag className="px-2.5 py-1 text-xs">{tech}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        </ul>
      </Container>
    </section>
  );
}
