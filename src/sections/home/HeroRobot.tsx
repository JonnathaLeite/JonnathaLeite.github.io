import { useEffect, useState } from 'react';
import { SplineScene } from '@/components/ui/SplineScene';
import { asset } from '@/lib/seo';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Robô 3D do topo, atrás do texto. Não carrega quando o visitante pediu menos animação.
 * No celular fica centralizado e mais apagado, para o texto continuar legível.
 */
export function HeroRobot() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION);
    const update = () => setShow(!reduced.matches);
    update();
    reduced.addEventListener('change', update);
    return () => reduced.removeEventListener('change', update);
  }, []);

  if (!show) return null;

  return (
    <div
      aria-hidden
      data-testid="hero-robot"
      className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_65%,transparent_100%)] opacity-20 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-[60%] lg:[mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%),linear-gradient(to_right,transparent_0%,#000_22%)] lg:[mask-composite:intersect] lg:opacity-100 dark:opacity-45"
    >
      <SplineScene scene={asset('3d/robo.splinecode')} wasmPath={asset('3d/spline')} />
    </div>
  );
}
