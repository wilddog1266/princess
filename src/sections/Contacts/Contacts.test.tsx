import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Contacts } from './Contacts';

const submit = () =>
  fireEvent.click(screen.getByRole('button', { name: /request appointment/i }));

describe('Contacts booking form', () => {
  it('does not confirm an empty request and focuses the first invalid field', () => {
    render(<Contacts />);
    submit();

    expect(screen.queryByText('Thank you.')).toBeNull();
    const name = screen.getByLabelText('Your name');
    expect(name.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(name);
  });

  it('confirms a valid request and moves focus to the confirmation', () => {
    render(<Contacts />);
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Ann' } });
    fireEvent.change(screen.getByLabelText('Email or phone'), {
      target: { value: 'ann@example.com' },
    });
    submit();

    const thanks = screen.getByText('Thank you.');
    expect(document.activeElement).toBe(thanks);
  });
});

describe('Input error state', () => {
  it('colours the label as an error even when the field has a value', () => {
    render(<Contacts />);
    fireEvent.change(screen.getByLabelText('Email or phone'), { target: { value: 'nope' } });
    submit();

    const label = screen.getByText('Email or phone');
    expect(label.className).toContain('text-error');
    expect(label.className).not.toContain('text-text-muted');
  });
});
