import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { lerp } from '../../lib/utils';

const GLOW_EASE = 0.12; // glow inertia toward the exact pointer

/**
 * Custom pointer: a precise accent dot above a full-viewport canvas that paints
 * a warm glow trailing the cursor like a spotlight. The accent colour is read
 * from the --accent token and refreshed on theme change. Disabled on coarse
 * pointers and under reduced motion (native cursor kept).
 */
export function CursorEffect() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  const enabled = fine && !prefersReducedMotion;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const canvas = canvasRef.current;
    const dot = dotRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !dot || !ctx) return;

    root.classList.add('has-cursor');

    let accent = '216, 122, 94';
    let additive = false;
    const readTheme = () => {
      const hex = getComputedStyle(root).getPropertyValue('--accent').trim();
      const m = /^#?([0-9a-f]{6})$/i.exec(hex);
      if (m) {
        const value = m[1];
        if (!value) return;

        const n = parseInt(value, 16);
        accent = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
      }
      additive = root.getAttribute('data-theme') === 'dark';
    };
    readTheme();
    const themeObserver = new MutationObserver(() => {
      readTheme();
      wake();
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let px = -50;
    let py = -50;
    let gx = -50;
    let gy = -50;

    let raf = 0;
    let running = false;
    const tick = () => {
      gx = lerp(gx, px, GLOW_EASE);
      gy = lerp(gy, py, GLOW_EASE);
      // Snap and sleep once the glow has caught up; the next move wakes it.
      const settled = Math.abs(px - gx) < 0.1 && Math.abs(py - gy) < 0.1;
      if (settled) {
        gx = px;
        gy = py;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = additive ? 'lighter' : 'source-over';
      const r = 46;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
      glow.addColorStop(0, `rgba(${accent}, ${additive ? 0.28 : 0.2})`);
      glow.addColorStop(1, `rgba(${accent}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';

      running = !settled;
      if (running) raf = requestAnimationFrame(tick);
    };
    function wake() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    }

    // Scoped to the dot so each move restyles one element, not the document.
    const onMove = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      dot.style.setProperty('--cx', `${px}px`);
      dot.style.setProperty('--cy', `${py}px`);
      wake();
    };

    const onResize = () => {
      resize();
      wake();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      themeObserver.disconnect();
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="cursor-canvas" />
      <div ref={dotRef} aria-hidden className="cursor-dot" />
    </>
  );
}
