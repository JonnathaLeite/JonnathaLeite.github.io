import { useTranslation } from 'react-i18next';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { About } from '@/sections/home/About';
import { Contact } from '@/sections/home/Contact';
import { Expertise } from '@/sections/home/Expertise';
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
      <Expertise />
      <About />
      <Contact />
    </>
  );
}
