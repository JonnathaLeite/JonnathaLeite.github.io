import { useTranslation } from 'react-i18next';
import { ChannelIcon } from '@/components/layout/ChannelIcon';
import { Container } from '@/components/layout/Container';
import { availableChannels } from '@/components/layout/contactChannels';
import { ContactButton } from '@/components/ui/ContactButton';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const { t } = useTranslation(['home', 'common']);
  const message = t('common:cta.contactMessage');
  const channels = availableChannels(message);

  return (
    <section aria-labelledby="contato-title" id="contato" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="bg-fg text-bg relative overflow-hidden rounded-3xl px-6 py-14 sm:px-14 sm:py-20">
            <div
              aria-hidden
              className="bg-accent/40 pointer-events-none absolute -right-24 -bottom-32 size-96 rounded-full blur-3xl"
            />
            <p className="relative flex items-center gap-3 font-mono text-xs tracking-widest uppercase opacity-60">
              <span>04</span>
              <span aria-hidden className="h-px w-8 bg-current" />
              {t('contact.eyebrow')}
            </p>
            <h2
              id="contato-title"
              className="relative mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              {t('contact.title')}
            </h2>
            <p className="relative mt-5 max-w-xl text-base opacity-70 sm:text-lg">
              {t('contact.text')}
            </p>

            <div className="relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ContactButton
                label={t('common:cta.startProject')}
                message={message}
                subject={t('common:cta.contactSubject')}
                variant="inverse"
              />
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {channels.map((channel) => (
                  <li key={channel.key}>
                    <ExternalLink
                      href={channel.href}
                      className="inline-flex items-center gap-2 opacity-70 transition-opacity hover:opacity-100"
                    >
                      <ChannelIcon channel={channel.key} />
                      {t(`common:channels.${channel.key}`)}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
