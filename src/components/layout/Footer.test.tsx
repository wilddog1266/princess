import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from './Footer';
import { SITE } from '../../constants/site';

describe('Footer', () => {
  it('dials a digits-only phone number', () => {
    render(<Footer />);
    expect(screen.getByText(SITE.phone).getAttribute('href')).toBe('tel:+12125550148');
  });
});
