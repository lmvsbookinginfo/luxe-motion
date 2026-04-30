import { APP } from '~/config/app';

export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [
  {
    q: 'Can I book a ride at any time of the day or night?',
    a: 'Yes. Luxe Motion VIP operates 24/7, including weekends and major holidays.',
  },
  {
    q: 'How far in advance should I book?',
    a: '24 hours is recommended, but we support same-day and last-minute requests whenever possible.',
  },
  {
    q: 'Do you offer customized transportation packages?',
    a: 'Yes. We customize packages for corporate, wedding, event, and recurring transportation needs.',
  },
  {
    q: 'What safety measures do you follow?',
    a: 'Vehicles are inspected and sanitized regularly, and chauffeurs are licensed, trained, and background-checked.',
  },
  {
    q: 'What types of payment do you accept?',
    a: 'Major cards, corporate accounts, and secure online payments are supported.',
  },
  {
    q: 'How do I modify or cancel a booking?',
    a: `Call ${APP.support.phoneDisplay} or email ${APP.support.bookingEmail} to modify or cancel bookings.`,
  },
];
