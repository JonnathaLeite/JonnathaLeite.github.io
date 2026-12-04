import { useTranslation } from 'react-i18next';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { About } from '@/sections/home/About';
import { Contact } from '@/sections/home/Contact';
import { Services } from '@/sections/home/Services';
import { Hero } from '@/sections/home/Hero';
import { Projects } from '@/sections/home/Projects';

export default function Home() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: t('meta.homeTitle'),
    description: t('meta.homeDescription'),
    path: '/',
  });

  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <About />
      <Contact />
    </>
  );
}
