import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import type Lenis from 'lenis';
import { LenisContext } from '../../hooks/useLenis';
import { Preloader } from './Preloader';

const createLenis = () =>
  ({ stop: vi.fn(), start: vi.fn(), scrollTo: vi.fn() }) as unknown as Lenis & {
    stop: ReturnType<typeof vi.fn>;
    start: ReturnType<typeof vi.fn>;
    scrollTo: ReturnType<typeof vi.fn>;
  };

const finishCurtain = (container: HTMLElement) => {
  act(() => vi.advanceTimersByTime(1600));
  fireEvent.transitionEnd(container.querySelector('.preloader')!);
};

describe('Preloader', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('stops Lenis that is created after the curtain mounted, and restarts it once done', () => {
    const lenis = createLenis();
    const { container, rerender } = render(
      <LenisContext value={null}>
        <Preloader />
      </LenisContext>,
    );
    rerender(
      <LenisContext value={lenis}>
        <Preloader />
      </LenisContext>,
    );
    expect(lenis.stop).toHaveBeenCalled();
    expect(lenis.start).not.toHaveBeenCalled();

    finishCurtain(container);
    expect(lenis.start).toHaveBeenCalled();
    expect(document.body.style.overflow).toBe('');
  });

  it('lands on the section named in the URL hash instead of the top', () => {
    const section = document.createElement('section');
    section.id = 'prices';
    document.body.append(section);
    window.history.replaceState(null, '', '/#prices');
    const lenis = createLenis();

    const { container } = render(
      <LenisContext value={lenis}>
        <Preloader />
      </LenisContext>,
    );
    expect(window.scrollTo).not.toHaveBeenCalled();
    expect(section.scrollIntoView).toHaveBeenCalled();

    finishCurtain(container);
    expect(lenis.scrollTo).toHaveBeenCalledWith(section, { immediate: true });
  });

  it('starts at the top without a hash', () => {
    render(<Preloader />);
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  });
});
