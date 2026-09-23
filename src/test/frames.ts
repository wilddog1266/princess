import { vi } from 'vitest';

/** Canvas 2D context stub: every method is a no-op, gradients accept stops. */
export const stubCanvas = () => {
  const ctx = new Proxy(
    {},
    {
      get: (_, prop) =>
        String(prop).startsWith('create') ? () => ({ addColorStop: () => {} }) : () => {},
      set: () => true,
    },
  );
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    ctx as CanvasRenderingContext2D,
  );
};

/** Queues rAF callbacks so tests can step frames and see whether a loop is still scheduled. */
export const captureFrames = () => {
  let queue: FrameRequestCallback[] = [];
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    queue.push(cb);
    return queue.length;
  });
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  let clock = performance.now();
  return {
    pending: () => queue.length,
    /** Runs frames (50 ms apart) until none are scheduled; returns how many ran. */
    flush(max = 1000) {
      let count = 0;
      while (queue.length && count < max) {
        const current = queue;
        queue = [];
        clock += 50;
        current.forEach((cb) => cb(clock));
        count++;
      }
      return count;
    },
  };
};

export const pointerFine = () =>
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: query === '(pointer: fine)',
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  );
