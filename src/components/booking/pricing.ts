import type { RideDetails, SelectedVehiclePricing } from './bookingStore';
import { getVehiclePricingConfig, type TaxStrategy } from '~/data/vehiclePricing';

const METERS_PER_MILE = 1609.344;

const roundCurrency = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

const getDistanceMiles = (distanceMeters: number | null | undefined) =>
  distanceMeters && distanceMeters > 0 ? distanceMeters / METERS_PER_MILE : 0;

const getMinutesSinceMidnight = (pickupTime: string | null | undefined) => {
  if (!pickupTime) return null;
  const [hoursText, minutesText] = pickupTime.split(':');
  const hours = Number(hoursText);
  const minutes = Number(minutesText);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;
  return hours * 60 + minutes;
};

export const isNightPickupTime = (pickupTime: string | null | undefined) => {
  const minutes = getMinutesSinceMidnight(pickupTime);
  if (minutes === null) return false;
  return minutes >= 0 && minutes <= 5 * 60;
};

const calculateTaxAmount = (subtotal: number, tax: TaxStrategy) =>
  tax.type === 'fixed' ? tax.amount : roundCurrency(subtotal * tax.rate);

export const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

export function calculateVehiclePricing(vehicleId: string, ride: Partial<RideDetails>): SelectedVehiclePricing {
  const config = getVehiclePricingConfig(vehicleId).distance;
  const distanceMilesRaw = ride.serviceType === 'distance' ? getDistanceMiles(ride.distanceMeters) : 0;
  const distanceMiles = roundCurrency(distanceMilesRaw);
  const extraMiles = roundCurrency(Math.max(distanceMilesRaw - config.includedMiles, 0));
  const extraMileageCharge = roundCurrency(extraMiles * config.extraMileRate);
  const nightSurcharge = isNightPickupTime(ride.pickupTime) ? config.nightSurcharge : 0;
  const subtotal = roundCurrency(config.baseFare + extraMileageCharge + nightSurcharge);
  const tax = roundCurrency(calculateTaxAmount(subtotal, config.tax));
  const total = roundCurrency(subtotal + tax);

  return {
    baseFare: config.baseFare,
    distanceMiles,
    includedMiles: config.includedMiles,
    extraMiles,
    extraMileRate: config.extraMileRate,
    extraMileageCharge,
    nightSurcharge,
    tax,
    taxType: config.tax.type,
    taxValue: config.tax.type === 'fixed' ? config.tax.amount : config.tax.rate,
    total,
  };
}
