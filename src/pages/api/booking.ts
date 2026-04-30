import type { APIRoute } from 'astro';
import { bookingPayloadSchema, type BookingPayload } from '~/components/booking/bookingSchema';

const AIRTABLE_API_KEY = import.meta.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = import.meta.env.AIRTABLE_BASE_ID;
const AIRTABLE_TABLE_NAME = import.meta.env.AIRTABLE_TABLE_NAME || 'Bookings';

async function sendToAirtable(bookingRef: string, payload: BookingPayload) {
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.log('[booking -> airtable disabled]', bookingRef, JSON.stringify(payload));
    return { ok: true };
  }

  const pickup = 'pickupLocation' in payload.ride ? payload.ride.pickupLocation : payload.ride.route;
  const dropoff = 'dropoffLocation' in payload.ride ? (payload.ride.dropoffLocation ?? '') : '';
  const passengers = 'persons' in payload.ride ? payload.ride.persons : 0;
  const children = 'children' in payload.ride ? payload.ride.children : 0;

  const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE_NAME)}`;
  const body = {
    fields: {
      'Booking Ref': bookingRef,
      'Created At': new Date().toISOString(),
      'Service Type': payload.ride.serviceType,
      'Pickup Date': payload.ride.pickupDate,
      'Pickup Time': payload.ride.pickupTime,
      Pickup: pickup ?? '',
      'Drop-off': dropoff,
      Passengers: passengers,
      Children: children,
      Vehicle: payload.vehicle.name,
      'Base Fare': payload.vehicle.pricing.baseFare,
      'Extra Mileage Charge': payload.vehicle.pricing.extraMileageCharge,
      'Night Surcharge': payload.vehicle.pricing.nightSurcharge,
      Tax: payload.vehicle.pricing.tax,
      Total: payload.vehicle.pricing.total,
      'First Name': payload.contact.firstName,
      'Last Name': payload.contact.lastName,
      Email: payload.contact.email,
      Phone: payload.contact.phone,
      Notes: payload.contact.notes ?? '',
      'Raw Payload': JSON.stringify(payload),
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${AIRTABLE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Airtable error: ${response.status} ${await response.text()}`);
  }

  return response.json();
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const payload = await request.json();
    const parsed = bookingPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      return new Response(JSON.stringify({ success: false, error: 'Invalid payload', issues: parsed.error.issues }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const bookingRef = `LMV-${Date.now().toString(36).toUpperCase()}`;
    await sendToAirtable(bookingRef, parsed.data);

    return new Response(
      JSON.stringify({
        success: true,
        bookingRef,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('[booking] error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error instanceof Error ? error.message : 'Internal booking error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
