import { LazyMotion, MotionConfig } from 'motion/react';
import { Outlet, ScrollRestoration } from 'react-router';
import { Footer } from './Footer';
import { Header } from './Header';

const loadMotionFeatures = () => import('@/lib/motion-features').then((module) => module.default);

export function Layout() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div id="topo" className="flex min-h-dvh flex-col">
          <Header />
          <main id="conteudo" className="flex-1" tabIndex={-1}>
            <Outlet />
          </main>
          <Footer />
        </div>
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  );
}
