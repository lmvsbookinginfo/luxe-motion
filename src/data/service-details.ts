import { servicePageItems } from '~/data/services-page';

export interface ServiceDetail {
  slug: string;
  label: string;
  title: string;
  summary: string;
  overview: string;
  benefits: string[];
  perfectFor: string[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'airport-transfer',
    label: 'Airport Transfer',
    title: 'Reliable Airport Transfers Without The Chaos',
    summary: 'Flight tracking, curbside coordination, and punctual arrivals for every pickup and drop-off.',
    overview:
      'Our airport transfer service is designed for clients who cannot afford delays. We monitor real-time flight updates, coordinate terminal pickup details in advance, and ensure your chauffeur is staged and ready before you land.',
    benefits: ['Real-time flight monitoring', 'Meet-and-greet upon request', '24/7 SeaTac service'],
    perfectFor: ['Business travelers', 'Family airport runs', 'Private aviation transfers'],
  },
  {
    slug: 'concert',
    label: 'Concert',
    title: 'Concert Nights With Zero Parking Stress',
    summary: 'Door-to-venue arrivals with flexible return pickup after the show.',
    overview:
      'Concert traffic and parking can ruin the night. We handle routing, timing, and post-show pickup logistics so your group can focus on the experience, not the commute.',
    benefits: ['Direct venue drop-off', 'Flexible wait and return times', 'Multi-guest coordination'],
    perfectFor: ['Arena and stadium events', 'VIP guests', 'Groups heading to live shows'],
  },
  {
    slug: 'meeting-and-events',
    label: 'Meeting and Events',
    title: 'Coordinated Transportation For Meetings And Events',
    summary: 'Structured chauffeur logistics for corporate gatherings, conferences, and private events.',
    overview:
      'When timing matters across multiple guests, vehicles, or venues, our team coordinates every movement. We build a transport timeline, assign vehicle flow, and keep dispatch communication live throughout the event.',
    benefits: ['Multi-vehicle scheduling', 'Dedicated dispatch coordination', 'On-site timeline support'],
    perfectFor: ['Conferences', 'Corporate launches', 'Private galas'],
  },
  {
    slug: 'city-tour',
    label: 'City Tour',
    title: 'Private City Tours Built Around Your Schedule',
    summary: 'Custom Seattle itineraries with private chauffeur service and flexible stops.',
    overview:
      'Explore Seattle on your own terms with a private luxury vehicle and experienced chauffeur. You choose the route, pace, and stops while we maintain comfort, timing, and smooth navigation.',
    benefits: ['Personalized route planning', 'Flexible hourly booking', 'Premium comfort for long rides'],
    perfectFor: ['Out-of-town visitors', 'Client entertainment', 'Special occasion sightseeing'],
  },
  {
    slug: 'executive-corporate',
    label: 'Executive Corporate',
    title: 'Executive Corporate Travel That Protects Your Time',
    summary: 'Discreet premium transportation for leaders, teams, and business clients.',
    overview:
      'Our executive service prioritizes professionalism, discretion, and consistency. From airport arrivals to full-day roadshows, we deliver a smooth experience that reflects your brand standards.',
    benefits: ['Corporate account support', 'Professional chauffeur protocol', 'Confidential and discreet service'],
    perfectFor: ['Executives and board members', 'Client pickups', 'Roadshows and meetings'],
  },
  {
    slug: 'night-out',
    label: 'Night Out',
    title: 'Night Out Service For Effortless Multi-Stop Plans',
    summary: 'Safe premium late-night transportation for dinners, lounges, and celebrations.',
    overview:
      'Our night out service gives you complete flexibility for city evenings with multiple destinations. Keep the same chauffeur, adjust stops in real time, and finish the night with a safe ride home.',
    benefits: ['Late-night availability', 'Custom multi-stop routing', 'Safe return at any hour'],
    perfectFor: ['Birthdays and celebrations', 'Dinner-to-lounge itineraries', 'Couples and groups'],
  },
  {
    slug: 'prom',
    label: 'Prom',
    title: 'Prom Transportation That Balances Style And Safety',
    summary: 'Luxury arrivals with reliable chauffeur supervision for students and families.',
    overview:
      'Prom night should be memorable for the right reasons. We deliver polished transportation with safety-first execution, including clear pickup planning and dependable end-of-night drop-offs.',
    benefits: ['Parent-approved safety focus', 'Elegant group arrivals', 'Professional chauffeur support'],
    perfectFor: ['Prom and school dances', 'Group celebrations', 'Parents planning secure transport'],
  },
  {
    slug: 'weddings',
    label: 'Weddings',
    title: 'Wedding Day Transportation With Flawless Timing',
    summary: 'Refined logistics for couples, bridal parties, and VIP guests.',
    overview:
      'We handle the transportation layer of your wedding timeline with precision. From ceremony arrivals to reception transitions, every route is planned to keep your day smooth and stress-free.',
    benefits: ['Ceremony and reception coordination', 'Bridal party routing', 'Styled arrivals and departures'],
    perfectFor: ['Couple transportation', 'Guest shuttling', 'Full wedding-day logistics'],
  },
];

export const serviceDetailsBySlug = Object.fromEntries(
  serviceDetails.map((service) => [service.slug, service])
) as Record<string, ServiceDetail>;

export const serviceNavigation = servicePageItems.map((item) => ({
  slug: item.slug,
  title: item.title,
}));
