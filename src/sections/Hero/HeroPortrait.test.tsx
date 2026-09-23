import { afterEach, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { HeroPortrait } from './HeroPortrait';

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
});
