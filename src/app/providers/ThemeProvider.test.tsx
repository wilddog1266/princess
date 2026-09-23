import { describe, expect, it } from 'vitest';
import { act, render } from '@testing-library/react';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from '../../hooks/useTheme';
import type { ThemeContextValue } from '../../types/theme';

describe('ThemeProvider', () => {
  it('keeps the browser theme-color in step with the active theme', () => {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#f7f2ee';
    document.head.append(meta);
    document.documentElement.setAttribute('data-theme', 'light');

    let api: ThemeContextValue | undefined;
    const Probe = () => {
      api = useTheme();
      return null;
    };
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    act(() => api!.toggleTheme());
    expect(meta.content).toBe('#1a1715');
    act(() => api!.toggleTheme());
    expect(meta.content).toBe('#f7f2ee');
    meta.remove();
  });
});
