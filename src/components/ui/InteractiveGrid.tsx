import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

interface Pulse {
  col: number;
  row: number;
  born: number;
}

const RADIUS = 200;
const PUSH = 26;
const PULSE_LIFE = 1800;
const PULSE_EVERY = 280;

function readColors() {
  const style = getComputedStyle(document.documentElement);
  return {
    line: style.getPropertyValue('--grid-line').trim() || 'rgba(128,128,128,0.15)',
    accent: style.getPropertyValue('--accent').trim() || '#3346ff',
  };
}

function hexToRgb(color: string): [number, number, number] {
  const hex = color.replace('#', '');
  const value = hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex;
  const n = Number.parseInt(value, 16);
  return Number.isNaN(n) ? [51, 70, 255] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Grade de fundo desenhada em canvas: os vértices se afastam do cursor, as células próximas
 * acendem na cor de destaque e algumas piscam sozinhas. Para quando sai da tela ou a aba fica oculta
 * e fica estática com prefers-reduced-motion.
 */
export function InteractiveGrid({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let colors = readColors();
    let rgb = hexToRgb(colors.accent);
    let width = 0;
    let height = 0;
    let cell = 64;
    let cols = 0;
    let rows = 0;
    let ox = new Float32Array(0);
    let oy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let pulses: Pulse[] = [];
    let lastPulse = 0;
    const mouse = { x: 0, y: 0, active: false };
    let frame = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = width < 640 ? 48 : 64;
      cols = Math.ceil(width / cell) + 1;
      rows = Math.ceil(height / cell) + 1;
      const size = (cols + 1) * (rows + 1);
      ox = new Float32Array(size);
      oy = new Float32Array(size);
      vx = new Float32Array(size);
      vy = new Float32Array(size);
      pulses = [];
      draw(performance.now());
    };

    const index = (c: number, r: number) => r * (cols + 1) + c;
    const px = (c: number, r: number) => c * cell + (ox[index(c, r)] ?? 0);
    const py = (c: number, r: number) => r * cell + (oy[index(c, r)] ?? 0);
    const fill = (alpha: number) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;

    const fillCell = (c: number, r: number, alpha: number) => {
      ctx.fillStyle = fill(alpha);
      ctx.beginPath();
      ctx.moveTo(px(c, r), py(c, r));
      ctx.lineTo(px(c + 1, r), py(c + 1, r));
      ctx.lineTo(px(c + 1, r + 1), py(c + 1, r + 1));
      ctx.lineTo(px(c, r + 1), py(c, r + 1));
      ctx.closePath();
      ctx.fill();
    };

    const step = () => {
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const i = index(c, r);
          let tx = 0;
          let ty = 0;
          if (mouse.active) {
            const dx = c * cell - mouse.x;
            const dy = r * cell - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < RADIUS && d > 0.01) {
              const force = (1 - d / RADIUS) ** 2 * PUSH;
              tx = (dx / d) * force;
              ty = (dy / d) * force;
            }
          }
          vx[i] = ((vx[i] ?? 0) + (tx - (ox[i] ?? 0)) * 0.12) * 0.8;
          vy[i] = ((vy[i] ?? 0) + (ty - (oy[i] ?? 0)) * 0.12) * 0.8;
          ox[i] = (ox[i] ?? 0) + (vx[i] ?? 0);
          oy[i] = (oy[i] ?? 0) + (vy[i] ?? 0);
        }
      }
    };

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height);

      // Células piscando sozinhas.
      pulses = pulses.filter((pulse) => now - pulse.born < PULSE_LIFE);
      for (const pulse of pulses) {
        const t = (now - pulse.born) / PULSE_LIFE;
        fillCell(pulse.col, pulse.row, Math.sin(Math.PI * t) * 0.16);
      }

      // Células perto do cursor.
      if (mouse.active) {
        const mc = Math.floor(mouse.x / cell);
        const mr = Math.floor(mouse.y / cell);
        const reach = Math.ceil(RADIUS / cell);
        for (let r = Math.max(0, mr - reach); r <= Math.min(rows - 1, mr + reach); r++) {
          for (let c = Math.max(0, mc - reach); c <= Math.min(cols - 1, mc + reach); c++) {
            const d = Math.hypot((c + 0.5) * cell - mouse.x, (r + 0.5) * cell - mouse.y);
            if (d < RADIUS) fillCell(c, r, (1 - d / RADIUS) ** 2 * 0.32);
          }
        }
      }

      ctx!.strokeStyle = colors.line;
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      for (let r = 0; r <= rows; r++) {
        ctx!.moveTo(px(0, r), py(0, r));
        for (let c = 1; c <= cols; c++) ctx!.lineTo(px(c, r), py(c, r));
      }
      for (let c = 0; c <= cols; c++) {
        ctx!.moveTo(px(c, 0), py(c, 0));
        for (let r = 1; r <= rows; r++) ctx!.lineTo(px(c, r), py(c, r));
      }
      ctx!.stroke();

      // Pontos nos cruzamentos perto do cursor.
      if (mouse.active) {
        for (let r = 0; r <= rows; r++) {
          for (let c = 0; c <= cols; c++) {
            const d = Math.hypot(c * cell - mouse.x, r * cell - mouse.y);
            if (d < RADIUS) {
              ctx!.fillStyle = fill((1 - d / RADIUS) * 0.9);
              ctx!.beginPath();
              ctx!.arc(px(c, r), py(c, r), 1.8, 0, Math.PI * 2);
              ctx!.fill();
            }
          }
        }
      }
    }

    const loop = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (now - lastPulse > PULSE_EVERY && cols > 0) {
        lastPulse = now;
        pulses.push({
          col: Math.floor(Math.random() * cols),
          row: Math.floor(Math.random() * Math.min(rows, Math.ceil(rows * 0.8))),
          born: now,
        });
      }
      step();
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!reduced && !frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouse.active = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      mouse.x = x;
      mouse.y = y;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      start();
    });
    intersection.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      rgb = hexToRgb(colors.accent);
      if (reduced) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onVisibility = () => start();

    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
      document.addEventListener('visibilitychange', onVisibility);
    }

    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  );
}
