import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Navigation } from './Navigation';

describe('Navigation menu', () => {
  it('keeps the close button in the Tab cycle while the menu is open', () => {
    render(<Navigation />);
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(trigger);

    const panel = screen.getByRole('navigation', { name: 'Primary' });
    const links = panel.querySelectorAll('a');
    const last = links[links.length - 1]!;

    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute('aria-label')).toBe('Close menu');

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
  });
});
