import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Reviews } from './Reviews';
import { REVIEWS } from '../../constants/reviews';

describe('Reviews marquee', () => {
  it('exposes each quote to assistive tech once despite the doubled loop row', () => {
    const { container } = render(<Reviews />);

    expect(container.querySelectorAll('figure')).toHaveLength(REVIEWS.length * 2);
    expect(screen.getAllByRole('figure')).toHaveLength(REVIEWS.length);
  });
});
