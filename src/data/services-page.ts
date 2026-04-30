import type { ImageMetadata } from 'astro';
import { images } from '~/assets/images';
import { APP } from '~/config/app';

export interface ServicePageItem {
  slug: string;
  icon: 'plane' | 'briefcase' | 'compass' | 'calendar' | 'heart' | 'sparkle' | 'music' | 'moon';
  image: ImageMetadata;
  category: string;
  title: string;
  desc: string;
  highlights: string[];
}

export const servicePageItems: ServicePageItem[] = [
  {
    slug: 'airport-transfer',
    icon: 'plane',
    image: images.AIRPORT_TRANSFER,
    category: 'Transfer',
    title: 'Airport Transfer',
    desc: 'Seamless SeaTac pickups and drop-offs with flight tracking, meet-and-greet, and guaranteed punctual arrival.',
    highlights: ['SeaTac', 'Flight tracking', 'Meet & greet'],
  },
  {
    slug: 'executive-corporate',
    icon: 'briefcase',
    image: images.EXECUTIVE_CORPORATE,
    category: 'Corporate',
    title: 'Executive Corporate',
    desc: 'Discreet, polished transportation for business professionals, clients, and executive teams across Seattle.',
    highlights: ['Account billing', 'Discretion', 'Executive class'],
  },
  {
    slug: 'city-tour',
    icon: 'compass',
    image: images.CITY_TOUR,
    category: 'Leisure',
    title: 'City Tour',
    desc: 'Private luxury city experiences covering Seattle landmarks with custom routes and flexible stops.',
    highlights: ['Custom routes', 'Photo stops', 'Private chauffeur'],
  },
  {
    slug: 'meeting-and-events',
    icon: 'calendar',
    image: images.HERO,
    category: 'Corporate',
    title: 'Meeting and Events',
    desc: 'Coordinated transportation for conferences, meetings, galas, and high-touch event logistics.',
    highlights: ['Group logistics', 'Synchronized arrivals', 'Multi-vehicle coordination'],
  },
  {
    slug: 'weddings',
    icon: 'heart',
    image: images.WEDDINGS,
    category: 'Celebration',
    title: 'Weddings',
    desc: 'Elegant wedding transportation for couples, family, and bridal parties with impeccable timing.',
    highlights: ['Bridal party', 'Photography stops', 'Red-carpet arrival'],
  },
  {
    slug: 'prom',
    icon: 'sparkle',
    image: images.PROM,
    category: 'Celebration',
    title: 'Prom',
    desc: 'Safe, stylish, and memorable prom transportation with dedicated chauffeurs and luxury vehicles.',
    highlights: ['Safe return', 'Group travel', 'Dedicated chauffeur'],
  },
  {
    slug: 'concert',
    icon: 'music',
    image: images.CONCERT,
    category: 'Entertainment',
    title: 'Concert',
    desc: 'Door-to-venue service with stress-free pickup and drop-off for Seattle concert nights and live events.',
    highlights: ['Venue drop-off', 'Flexible wait time', 'No parking hassle'],
  },
  {
    slug: 'night-out',
    icon: 'moon',
    image: images.NIGHT_OUT,
    category: 'Entertainment',
    title: 'Night Out',
    desc: 'Late-night premium transportation for dinners, lounges, celebrations, and multi-stop city evenings.',
    highlights: ['Multi-stop routes', 'Late-night service', 'Safe ride home'],
  },
];

export const marqueeWords = [
  'Punctuality',
  'Discretion',
  'Elegance',
  '24/7 Service',
  'Licensed',
  'Chauffeured',
  'Premium Fleet',
  'Executive Class',
  'Curated',
  'Refined',
  'Trusted',
  'On Time',
];

export const servicesContactCards = [
  { label: 'Call Us Now', value: APP.support.phoneDisplay, sub: APP.support.availability, href: APP.support.phoneHref },
  {
    label: 'Email Us',
    value: APP.support.bookingEmail,
    sub: 'Reservations & Quotes',
    href: APP.support.bookingEmailHref,
  },
  {
    label: 'General Inquiries',
    value: APP.support.infoEmail,
    sub: 'Questions & Partnerships',
    href: APP.support.infoEmailHref,
  },
  { label: 'Visit / Mail', value: APP.support.addressShort, sub: APP.support.region, href: '#' },
];
