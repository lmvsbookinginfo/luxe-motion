import { APP } from '~/config/app';

export interface ContactCardItem {
  icon: 'phone' | 'mail' | 'mapPin';
  label: string;
  value: string;
  href: string;
  sub: string;
}

export const contactCardsLeft: ContactCardItem[] = [
  {
    icon: 'phone',
    label: 'Call Us Now',
    value: APP.support.phoneDisplay,
    href: APP.support.phoneHref,
    sub: APP.support.availability,
  },
  {
    icon: 'mail',
    label: 'Email Us',
    value: APP.support.bookingEmail,
    href: APP.support.bookingEmailHref,
    sub: 'Reservations & Quotes',
  },
  {
    icon: 'mail',
    label: 'General Inquiries',
    value: APP.support.infoEmail,
    href: APP.support.infoEmailHref,
    sub: 'Questions & Partnerships',
  },
  {
    icon: 'mapPin',
    label: 'Address',
    value: APP.support.addressShort,
    href: '#',
    sub: APP.support.region,
  },
];

export const contactServiceOptions = [
  'Select a service',
  'Airport Transfer',
  'Private Jet Pickup / Drop',
  'Corporate Transportation',
  'Seattle City Tour',
  'Cruise Port Transfer',
  'Wedding Event',
  'Sports Event',
  'Hourly As Directed',
  'Meeting and Events',
  'Concert / Night Out',
  'Prom',
];

export const contactVehicleOptions = [
  'Select a vehicle',
  'Luxury Sedan',
  'Cadillac Escalade (Executive SUV)',
  'Chevrolet Suburban (Premium SUV)',
  'GMC Yukon (Premium SUV)',
  'Mercedes Sprinter Shuttle',
  'Not Sure / Recommend for Me',
];
