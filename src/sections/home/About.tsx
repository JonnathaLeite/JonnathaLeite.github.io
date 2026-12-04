import { useTranslation } from 'react-i18next';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const principles = ['problem', 'data', 'tests', 'simple'] as const;

export function About() {
  const { t } = useTranslation('home');

  return (
    <section
      aria-labelledby="sobre-title"
      id="sobre"
      className="border-line bg-surface/50 border-y py-24 sm:py-32"
    >
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="sobre-title"
            index="03"
            eyebrow={t('about.eyebrow')}
            title={t('about.title')}
          />
          <Reveal delay={0.1}>
            <p className="text-muted mt-8 text-lg leading-relaxed text-pretty">{t('about.bio')}</p>
          </Reveal>
        </div>

        <div>
          <h3 className="text-subtle font-mono text-xs tracking-widest uppercase">
            {t('about.principlesTitle')}
          </h3>
          <ol className="divide-line border-line mt-6 divide-y border-y">
            {principles.map((key, index) => (
              <li key={key}>
                <Reveal delay={index * 0.06} className="flex gap-6 py-6">
                  <span className="text-accent font-mono text-sm tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-semibold tracking-tight">
                      {t(`about.principles.${key}.title`)}
                    </h4>
                    <p className="text-muted mt-1.5 text-sm leading-relaxed">
                      {t(`about.principles.${key}.text`)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
