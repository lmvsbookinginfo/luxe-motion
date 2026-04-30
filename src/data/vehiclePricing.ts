export type TaxStrategy =
  | {
      type: 'fixed';
      amount: number;
    }
  | {
      type: 'percentage';
      rate: number;
    };

export interface DistancePricingConfig {
  includedMiles: number;
  baseFare: number;
  extraMileRate: number;
  nightSurcharge: number;
  tax: TaxStrategy;
}

export interface VehiclePricingConfig {
  distance: DistancePricingConfig;
}

export const vehiclePricingById: Record<string, VehiclePricingConfig> = {
  'luxury-sedan-car': {
    distance: {
      includedMiles: 15,
      baseFare: 95,
      extraMileRate: 6,
      nightSurcharge: 25,
      tax: { type: 'percentage', rate: 0.2 },
    },
  },
  'cadillac-escalade': {
    distance: {
      includedMiles: 15,
      baseFare: 95,
      extraMileRate: 6,
      nightSurcharge: 25,
      tax: { type: 'percentage', rate: 0.2 },
    },
  },
  'chevrolet-suburban': {
    distance: {
      includedMiles: 15,
      baseFare: 95,
      extraMileRate: 6,
      nightSurcharge: 25,
      tax: { type: 'percentage', rate: 0.2 },
    },
  },
  'gmc-yukon': {
    distance: {
      includedMiles: 15,
      baseFare: 95,
      extraMileRate: 6,
      nightSurcharge: 25,
      tax: { type: 'percentage', rate: 0.2 },
    },
  },
  'mercedes-sprinter-shuttle': {
    distance: {
      includedMiles: 15,
      baseFare: 300,
      extraMileRate: 10,
      nightSurcharge: 50,
      tax: { type: 'percentage', rate: 0.3 },
    },
  },
};

export function getVehiclePricingConfig(vehicleId: string): VehiclePricingConfig {
  const config = vehiclePricingById[vehicleId];
  if (!config) {
    throw new Error(`Missing pricing config for vehicle "${vehicleId}"`);
  }
  return config;
}
