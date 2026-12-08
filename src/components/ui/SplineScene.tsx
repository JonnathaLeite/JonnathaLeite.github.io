import { Component, Suspense, lazy, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  /** Arquivo .splinecode servido pelo próprio site. */
  scene: string;
  /** Pasta com os .wasm do motor do Spline, também servida pelo site (sem requisições a terceiros). */
  wasmPath: string;
  className?: string;
}

/** Se a cena falhar ao carregar, some só ela: o resto da página continua funcionando. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Cena 3D do Spline, carregada sob demanda para não pesar a primeira pintura da página. */
export function SplineScene({ scene, wasmPath, className }: SplineSceneProps) {
  return (
    <SceneBoundary>
      <Suspense
        fallback={
          <div className="flex size-full items-center justify-center" data-testid="spline-loading">
            <span className="border-line border-t-accent size-8 animate-spin rounded-full border-2" />
          </div>
        }
      >
        <Spline scene={scene} wasmPath={wasmPath} className={cn('size-full', className)} />
      </Suspense>
    </SceneBoundary>
  );
}
