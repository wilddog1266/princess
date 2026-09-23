export interface BookingValues {
  name: string;
  contact: string;
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS = /^\+?[\d\s().-]+$/;

const isPhone = (value: string) => {
  const digits = value.replace(/\D/g, '').length;
  return PHONE_CHARS.test(value) && digits >= 7 && digits <= 15;
};

/** Booking form rules: a name, and a contact that is an email or a phone number. */
export function validateBooking({ name, contact }: BookingValues): BookingErrors {
  const errors: BookingErrors = {};
  const trimmedContact = contact.trim();

  if (!name.trim()) errors.name = 'Please tell us your name.';

  if (!trimmedContact) errors.contact = 'Please add an email or phone number.';
  else if (!EMAIL.test(trimmedContact) && !isPhone(trimmedContact))
    errors.contact = 'Enter a valid email or phone number.';

  return errors;
}
