import { describe, expect, it } from 'vitest';
import { validateBooking } from './booking';

describe('validateBooking', () => {
  it('requires a name and a contact', () => {
    expect(validateBooking({ name: '  ', contact: '' })).toEqual({
      name: expect.any(String),
      contact: expect.any(String),
    });
  });

  it('accepts an email or a phone number', () => {
    expect(validateBooking({ name: 'Ann', contact: 'ann@example.com' })).toEqual({});
    expect(validateBooking({ name: 'Ann', contact: '+1 (212) 555-0148' })).toEqual({});
  });

  it('rejects a contact that is neither', () => {
    expect(validateBooking({ name: 'Ann', contact: 'ann@' }).contact).toBeDefined();
    expect(validateBooking({ name: 'Ann', contact: '12-34' }).contact).toBeDefined();
    expect(validateBooking({ name: 'Ann', contact: 'call me' }).contact).toBeDefined();
  });
});
