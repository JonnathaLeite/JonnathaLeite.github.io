import { useEffect, useRef, useState } from 'react';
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

  // O robô fica atrás do texto, então o mouse nunca chega ao canvas dele. Repassamos o movimento
  // do mouse na página inteira para o canvas, e ele vira a cabeça na direção do cursor.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!show) return;
    const forward = (event: PointerEvent) => {
      const canvas = box.current?.querySelector('canvas');
      if (!canvas || event.target === canvas || event.pointerType === 'touch') return;
      canvas.dispatchEvent(
        new PointerEvent('pointermove', {
          clientX: event.clientX,
          clientY: event.clientY,
          screenX: event.screenX,
          screenY: event.screenY,
          pointerId: event.pointerId,
          pointerType: event.pointerType,
          isPrimary: event.isPrimary,
        }),
      );
    };
    window.addEventListener('pointermove', forward, { passive: true });
    return () => window.removeEventListener('pointermove', forward);
  }, [show]);

  if (!show) return null;

  return (
    <div
      ref={box}
      aria-hidden
      data-testid="hero-robot"
      className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_65%,transparent_100%)] opacity-20 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-[60%] lg:[mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%),linear-gradient(to_right,transparent_0%,#000_22%)] lg:[mask-composite:intersect] lg:opacity-100 dark:opacity-45"
    >
      <SplineScene scene={asset('3d/robo.splinecode')} wasmPath={asset('3d/spline')} />
    </div>
  );
}
