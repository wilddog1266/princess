import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { HeroPortrait } from './HeroPortrait';
import { captureFrames, pointerFine, stubCanvas } from '../../test/frames';

const mockMatchMedia = (matching: string) =>
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: query === matching,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  );

describe('HeroPortrait', () => {
  afterEach(() => vi.restoreAllMocks());

  it('serves modern formats instead of the multi-megabyte PNG', () => {
    const { container } = render(<HeroPortrait />);
    expect(container.querySelector('source')?.getAttribute('type')).toBe('image/avif');
    expect(container.querySelector('img')?.getAttribute('src')).toMatch(/\.webp/);
  });

  it('skips the pointer-reveal layer on coarse pointers', () => {
    mockMatchMedia('(pointer: coarse)');
    const { container } = render(<HeroPortrait />);
    expect(container.querySelector('canvas')).toBeNull();
  });

  it('keeps the pointer-reveal layer on fine pointers', () => {
    mockMatchMedia('(pointer: fine)');
    const { container } = render(<HeroPortrait />);
    expect(container.querySelector('canvas')).not.toBeNull();
  });

  it('runs its frame loop only while the pointer is over it or the trail fades', () => {
    pointerFine();
    stubCanvas();
    HTMLImageElement.prototype.decode = () => Promise.resolve();
    window.ResizeObserver = class {
      observe() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;
    const frames = captureFrames();
    const { container } = render(<HeroPortrait />);
    expect(frames.pending()).toBe(0);

    const surface = container.firstElementChild!;
    fireEvent.mouseEnter(surface);
    fireEvent.mouseMove(surface, { clientX: 200, clientY: 200 });
    expect(frames.pending()).toBe(1);
    frames.flush(20);
    expect(frames.pending()).toBe(1);

    fireEvent.mouseLeave(surface);
    expect(frames.flush()).toBeLessThan(1000);
    expect(frames.pending()).toBe(0);

    fireEvent.mouseMove(surface, { clientX: 220, clientY: 210 });
    expect(frames.pending()).toBe(1);
  });
});
