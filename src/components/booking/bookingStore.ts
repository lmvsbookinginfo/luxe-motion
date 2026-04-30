import { atom, map } from 'nanostores';

export type ServiceType = 'distance' | 'hourly' | 'flat_rate';
export type TransferType = 'one_way' | 'round_trip';

export interface RideDetails {
  serviceType: ServiceType;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  pickupLat: number | null;
  pickupLng: number | null;
  dropoffLocation: string | null;
  dropoffLat: number | null;
  dropoffLng: number | null;
  route: string | null;
  distanceText: string | null;
  durationText: string | null;
  distanceMeters: number | null;
  durationSeconds: number | null;
  duration: number | null;
  transferType: TransferType | null;
  persons: number | null;
  children: number | null;
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
}

export interface SelectedVehiclePricing {
  baseFare: number;
  distanceMiles: number;
  includedMiles: number;
  extraMiles: number;
  extraMileRate: number;
  extraMileageCharge: number;
  nightSurcharge: number;
  tax: number;
  taxType: 'fixed' | 'percentage';
  taxValue: number;
  total: number;
}

export interface SelectedVehicle {
  id: string;
  name: string;
  pricing: SelectedVehiclePricing;
}

export const currentStep = atom<1 | 2 | 3 | 4>(1);
export const rideDetails = map<Partial<RideDetails>>({ serviceType: 'distance' });
export const selectedVehicle = atom<SelectedVehicle | null>(null);
export const contactDetails = map<Partial<ContactDetails>>({});
export const bookingRef = atom<string | null>(null);

export function goToStep(step: 1 | 2 | 3 | 4) {
  currentStep.set(step);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function resetBooking() {
  currentStep.set(1);
  rideDetails.set({ serviceType: 'distance' });
  selectedVehicle.set(null);
  contactDetails.set({});
  bookingRef.set(null);
}
