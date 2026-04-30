import type { ImageMetadata } from 'astro';
import v1 from './v1.avif';
import v2 from './v2.avif';
import cadillac from './Cadillac.jpg';
import mb_sprinter_passenger_van from './MB_Sprinter_Passenger_Van_.webp';
import lyriq from './Lyriq.avif';
import hero from './hero.avif';
import airport_transfer from './airport-transfer-ai.avif';
import executive_corporate from './executive-corporate-ai.avif';
import city_tour from './city-tour.jpg';
// import meeting_and_events from './meeting-and-events-ai.avif';
import weddings from './wedding.avif';
import prom from './prom.avif';
import concert from './concert.avif';
import night_out from './night-out.avif';
import services from './services.avif';
import about from './about.avif';
import interior from './interior.avif';
import about_hero from './about-hero.avif';
import fleet_hero from './fleet-hero.avif';
import contact_hero from './contact-hero.avif';

export const images = {
  GMC_YUKON: v1,
  CHEVY_SUBURBAN: v2,
  CADILLAC: cadillac,
  VAN: mb_sprinter_passenger_van,
  LYRIQ: lyriq,
  HERO: hero,
  AIRPORT_TRANSFER: airport_transfer,
  EXECUTIVE_CORPORATE: executive_corporate,
  CITY_TOUR: city_tour,
  // MEETING_AND_EVENTS: meeting_and_events,
  WEDDINGS: weddings,
  PROM: prom,
  CONCERT: concert,
  NIGHT_OUT: night_out,
  SERVICES: services,
  ABOUT: about,
  INTERIOR: interior,
  ABOUT_HERO: about_hero,
  FLEET_HERO: fleet_hero,
  CONTACT_HERO: contact_hero,
} as const satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof images;
