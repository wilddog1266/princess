import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Custom pointer: a precise accent dot that replaces the native cursor.
 * Disabled on coarse pointers and under reduced motion (native cursor kept).
 */
export function CursorEffect() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;
  const enabled = fine && !prefersReducedMotion;
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const dot = dotRef.current;
    if (!dot) return;

    root.classList.add('has-cursor');

    // Scoped to the dot so each move restyles one element, not the document.
    const onMove = (event: PointerEvent) => {
      dot.style.setProperty('--cx', `${event.clientX}px`);
      dot.style.setProperty('--cy', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      root.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={dotRef} aria-hidden className="cursor-dot" />;
}
