import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { CursorEffect } from './CursorEffect';
import { captureFrames, pointerFine, stubCanvas } from '../../test/frames';

describe('CursorEffect', () => {
  afterEach(() => vi.restoreAllMocks());

  it('only animates while the glow is catching up with the pointer', () => {
    pointerFine();
    stubCanvas();
    const frames = captureFrames();
    const { container } = render(<CursorEffect />);
    expect(frames.pending()).toBe(0);

    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 400, clientY: 300 }));
    });
    expect(frames.pending()).toBe(1);
    expect(frames.flush()).toBeLessThan(200);
    expect(frames.pending()).toBe(0);

    const dot = container.querySelector<HTMLElement>('.cursor-dot')!;
    expect(dot.style.getPropertyValue('--cx')).toBe('400px');
    expect(document.documentElement.style.getPropertyValue('--cx')).toBe('');
  });
});
