import { z } from 'zod';

export const rideDetailsSchema = z.discriminatedUnion('serviceType', [
  z.object({
    serviceType: z.literal('distance'),
    pickupDate: z.string().min(1, 'Pickup date required'),
    pickupTime: z.string().min(1, 'Pickup time required'),
    pickupLocation: z.string().min(1, 'Pickup location required'),
    dropoffLocation: z.string().min(1, 'Drop-off location required'),
    transferType: z.enum(['one_way', 'round_trip']),
    persons: z.number().int().min(1, 'At least 1 passenger'),
    children: z.number().int().min(0),
    pickupLat: z.number().nullable().optional(),
    pickupLng: z.number().nullable().optional(),
    dropoffLat: z.number().nullable().optional(),
    dropoffLng: z.number().nullable().optional(),
    distanceText: z.string().nullable().optional(),
    durationText: z.string().nullable().optional(),
    distanceMeters: z.number().nullable().optional(),
    durationSeconds: z.number().nullable().optional(),
  }),
  z.object({
    serviceType: z.literal('hourly'),
    pickupDate: z.string().min(1, 'Pickup date required'),
    pickupTime: z.string().min(1, 'Pickup time required'),
    pickupLocation: z.string().min(1, 'Pickup location required'),
    duration: z.number().int().min(1, 'Min 1 hour').max(12, 'Max 12 hours'),
    persons: z.number().int().min(1, 'At least 1 passenger'),
    children: z.number().int().min(0),
    dropoffLocation: z.string().nullable().optional(),
    pickupLat: z.number().nullable().optional(),
    pickupLng: z.number().nullable().optional(),
    dropoffLat: z.number().nullable().optional(),
    dropoffLng: z.number().nullable().optional(),
    distanceText: z.string().nullable().optional(),
    durationText: z.string().nullable().optional(),
    distanceMeters: z.number().nullable().optional(),
    durationSeconds: z.number().nullable().optional(),
  }),
  z.object({
    serviceType: z.literal('flat_rate'),
    pickupDate: z.string().min(1, 'Pickup date required'),
    pickupTime: z.string().min(1, 'Pickup time required'),
    route: z.string().min(1, 'Route required'),
    transferType: z.enum(['one_way', 'round_trip']),
  }),
]);

export const contactSchema = z.object({
  firstName: z.string().min(2, 'First name required'),
  lastName: z.string().min(2, 'Last name required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(7, 'Invalid phone number'),
  notes: z.string().max(500).optional(),
});

export const bookingPayloadSchema = z.object({
  ride: rideDetailsSchema,
  vehicle: z.object({
    id: z.string(),
    name: z.string(),
    pricing: z.object({
      baseFare: z.number(),
      distanceMiles: z.number(),
      includedMiles: z.number(),
      extraMiles: z.number(),
      extraMileRate: z.number(),
      extraMileageCharge: z.number(),
      nightSurcharge: z.number(),
      tax: z.number(),
      taxType: z.enum(['fixed', 'percentage']),
      taxValue: z.number(),
      total: z.number(),
    }),
  }),
  contact: contactSchema,
});

export type BookingPayload = z.infer<typeof bookingPayloadSchema>;
