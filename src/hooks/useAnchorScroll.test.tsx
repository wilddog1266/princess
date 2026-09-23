import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { useAnchorScroll } from './useAnchorScroll';

function Page() {
  useAnchorScroll();
  return (
    <>
      <a href="#services">Services</a>
      <section id="services" />
    </>
  );
}

describe('useAnchorScroll', () => {
  it('records the section in the URL so it can be shared and navigated back from', () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(<Page />);

    fireEvent.click(screen.getByText('Services'));

    expect(window.location.hash).toBe('#services');
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });
});
