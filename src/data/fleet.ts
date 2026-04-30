import type { ImageMetadata } from 'astro';
import { images } from '~/assets/images';

export interface FleetItem {
  name: string;
  class: string;
  year: string;
  passengers: string;
  bags: number;
  tagline: string;
  image: ImageMetadata;
  features: {
    icon: 'shield' | 'sofa' | 'eye' | 'droplet' | 'wifi' | 'space' | 'lightbulb';
    label: string;
  }[];
}

export interface BookingVehicle {
  id: string;
  name: string;
  description: string;
  maxPassengers: number;
  displayPassengers?: string;
  maxSuitcases: number;
  type: 'SUV' | 'Limousine' | 'Sedan';
  image: ImageMetadata;
}

export const flatRoutes = ['Cracow Old Town', 'Seattle Downtown', 'SEA Airport - Bellevue'];

export const bookingVehicles: BookingVehicle[] = [
  {
    id: 'luxury-sedan-car',
    name: 'Luxury Sedan Car',
    description: 'Premium sedan built for discreet executive transfers.',
    maxPassengers: 2,
    maxSuitcases: 3,
    type: 'Sedan',
    image: images.LYRIQ,
  },
  {
    id: 'cadillac-escalade',
    name: 'Cadillac Escalade',
    description: 'Flagship SUV with refined comfort and strong road presence.',
    maxPassengers: 6,
    maxSuitcases: 6,
    type: 'SUV',
    image: images.CADILLAC,
  },
  {
    id: 'chevrolet-suburban',
    name: 'Chevrolet Suburban',
    description: 'Spacious SUV for groups, airport runs, and event transfers.',
    maxPassengers: 6,
    maxSuitcases: 6,
    type: 'SUV',
    image: images.CHEVY_SUBURBAN,
  },
  {
    id: 'gmc-yukon',
    name: 'GMC Yukon',
    description: 'Luxury full-size SUV with executive cabin comfort.',
    maxPassengers: 6,
    maxSuitcases: 6,
    type: 'SUV',
    image: images.GMC_YUKON,
  },
  {
    id: 'mercedes-sprinter-shuttle',
    name: 'Mercedes Sprinter Shuttle',
    description: 'Executive shuttle ideal for larger parties and luggage-heavy trips.',
    maxPassengers: 14,
    displayPassengers: '10-14',
    maxSuitcases: 10,
    type: 'Limousine',
    image: images.VAN,
  },
];

const defaultFeaturesByType: Record<
  BookingVehicle['type'],
  {
    icon: 'shield' | 'sofa' | 'eye' | 'droplet' | 'wifi' | 'space' | 'lightbulb';
    label: string;
  }[]
> = {
  Sedan: [
    { icon: 'shield', label: 'Professional Chauffeur' },
    { icon: 'sofa', label: 'Black Leather Seating' },
    { icon: 'eye', label: 'Tinted Windows' },
    { icon: 'droplet', label: 'Complimentary Fiji Water' },
    { icon: 'wifi', label: 'Complimentary WiFi' },
  ],
  SUV: [
    { icon: 'shield', label: 'Professional Chauffeur' },
    { icon: 'sofa', label: 'Black Leather Seating' },
    { icon: 'eye', label: 'Tinted Windows' },
    { icon: 'droplet', label: 'Complimentary Fiji Water' },
    { icon: 'wifi', label: 'Complimentary WiFi' },
  ],
  Limousine: [
    { icon: 'shield', label: 'Professional Chauffeur' },
    { icon: 'sofa', label: 'Black Leather Seating' },
    { icon: 'eye', label: 'Tinted Windows' },
    { icon: 'space', label: 'Ample Leg Room' },
    { icon: 'lightbulb', label: 'Ambient Lighting' },
    { icon: 'wifi', label: 'Complimentary WiFi' },
  ],
};

export const fleet: FleetItem[] = bookingVehicles.map((vehicle) => ({
  name: vehicle.name,
  class: `${vehicle.type} Class`,
  year: '2026',
  passengers: vehicle.displayPassengers ?? String(vehicle.maxPassengers),
  bags: vehicle.maxSuitcases,
  tagline:
    vehicle.type === 'Limousine'
      ? 'Signature comfort for milestone moments.'
      : vehicle.type === 'SUV'
        ? 'Commanding presence with refined comfort.'
        : 'Executive discretion in its purest form.',
  image: vehicle.image,
  features: defaultFeaturesByType[vehicle.type],
}));
