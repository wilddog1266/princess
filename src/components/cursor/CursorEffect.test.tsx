import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { CursorEffect } from './CursorEffect';
import { pointerFine } from '../../test/frames';

describe('CursorEffect', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders only the pointer dot — no trailing glow layer', () => {
    pointerFine();
    const { container } = render(<CursorEffect />);
    expect(container.querySelector('canvas')).toBeNull();

    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 400, clientY: 300 }));
    });
    const dot = container.querySelector<HTMLElement>('.cursor-dot')!;
    expect(dot.style.getPropertyValue('--cx')).toBe('400px');
    expect(document.documentElement.style.getPropertyValue('--cx')).toBe('');
  });
});
