import type { APIRoute } from 'astro';
import { Resend } from 'resend';

import { bookingPayloadSchema, type BookingPayload } from '~/components/booking/bookingSchema';
import { formatCurrency } from '~/components/booking/pricing';
import { APP } from '~/config/app';

export const prerender = false;

const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;
const BOOKING_TO_EMAIL = import.meta.env.LUXE_MOTION_VIP_EMAIL;
const RESEND_FROM_EMAIL = import.meta.env.RESEND_FROM_EMAIL;
const AIRPORT_NOTE = APP.messaging.airportPickupNote;

const serviceLabels: Record<string, string> = {
  distance: 'Distance',
  hourly: 'Hourly',
  flat_rate: 'Flat Rate',
};

const transferTypeLabels: Record<string, string> = {
  one_way: 'One Way',
  round_trip: 'Round Trip',
};

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const createBookingReference = () => `LMV-${Date.now().toString(36).toUpperCase()}`;

const ensureSent = async (sendPromise: ReturnType<Resend['emails']['send']>, recipientLabel: string) => {
  const result = await sendPromise;

  if (result.error) {
    throw new Error(`${recipientLabel} email failed: ${result.error.message}`);
  }

  return result;
};

const getBookingView = (payload: BookingPayload) => {
  const ride = payload.ride;
  const vehicle = payload.vehicle;
  const contact = payload.contact;
  const pricing = vehicle.pricing;

  return {
    service: serviceLabels[ride.serviceType] ?? ride.serviceType,
    pickup: 'pickupLocation' in ride ? ride.pickupLocation : ride.route,
    dropoff: 'dropoffLocation' in ride ? (ride.dropoffLocation ?? 'N/A') : 'N/A',
    totalDistance: 'distanceText' in ride ? (ride.distanceText ?? 'N/A') : 'N/A',
    totalTime: 'durationText' in ride ? (ride.durationText ?? 'N/A') : 'N/A',
    dateTime: `${ride.pickupDate} ${ride.pickupTime}`,
    vehicleName: vehicle.name,
    baseFare: formatCurrency(pricing.baseFare),
    extraMilesFare: formatCurrency(pricing.extraMileageCharge),
    extraMiles: `${pricing.extraMiles.toFixed(2)} mi`,
    nightCharge: formatCurrency(pricing.nightSurcharge),
    tax: formatCurrency(pricing.tax),
    total: formatCurrency(pricing.total),
    passengers: 'persons' in ride ? String(ride.persons ?? 'N/A') : 'N/A',
    children: 'children' in ride ? String(ride.children ?? 'N/A') : 'N/A',
    transferType: 'transferType' in ride ? (transferTypeLabels[ride.transferType ?? ''] ?? 'N/A') : 'N/A',
    note: contact.notes?.trim() || 'None',
    contactName: `${contact.firstName} ${contact.lastName}`.trim(),
    contactEmail: contact.email,
    contactPhone: contact.phone,
  };
};

const buildSummaryRows = (view: ReturnType<typeof getBookingView>) => `
  <tr><td style="padding:8px 0;color:#666;"><strong>Service</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.service)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Pickup</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.pickup)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Drop-off</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.dropoff)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Total Distance</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.totalDistance)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Total Time</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.totalTime)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Date / Time</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.dateTime)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Passengers</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.passengers)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Children</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.children)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Transfer Type</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.transferType)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Vehicle</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.vehicleName)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Base Fare</strong></td><td style="padding:8px 0;color:#111;">${view.baseFare}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Extra Miles</strong></td><td style="padding:8px 0;color:#111;">${view.extraMilesFare} (${escapeHtml(view.extraMiles)})</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Night Charge</strong></td><td style="padding:8px 0;color:#111;">${view.nightCharge}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Tax</strong></td><td style="padding:8px 0;color:#111;">${view.tax}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Total</strong></td><td style="padding:8px 0;color:#111;">${view.total}</td></tr>
`;

const buildContactRows = (view: ReturnType<typeof getBookingView>) => `
  <tr><td style="padding:8px 0;color:#666;"><strong>Name</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.contactName)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Email</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.contactEmail)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Phone</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.contactPhone)}</td></tr>
  <tr><td style="padding:8px 0;color:#666;"><strong>Notes</strong></td><td style="padding:8px 0;color:#111;">${escapeHtml(view.note)}</td></tr>
`;

const buildClientEmailHtml = (bookingReference: string, payload: BookingPayload) => {
  const view = getBookingView(payload);

  return `
    <div style="font-family:Arial,sans-serif;color:#111;line-height:1.6;">
      <h2 style="margin-bottom:12px;">New Booking Request</h2>
      <p><strong>Booking Reference:</strong> ${escapeHtml(bookingReference)}</p>
      <h3 style="margin:24px 0 8px;">Booking Summary</h3>
      <table style="width:100%;border-collapse:collapse;">${buildSummaryRows(view)}</table>
      <p style="margin:16px 0 0;color:#555;">${escapeHtml(AIRPORT_NOTE)}</p>
      <h3 style="margin:24px 0 8px;">Contact Details</h3>
      <table style="width:100%;border-collapse:collapse;">${buildContactRows(view)}</table>
    </div>
  `;
};

const buildCustomerEmailHtml = (bookingReference: string, payload: BookingPayload) => {
  const view = getBookingView(payload);

  return `
    <div style="font-family:Arial,sans-serif;color:#111;line-height:1.6;">
      <h2 style="margin-bottom:12px;">Thank You For Your Booking</h2>
      <p>Hello ${escapeHtml(payload.contact.firstName)},</p>
      <p>Thank you for choosing Luxe Motion VIP. Your booking request has been received and confirmed.</p>
      <p><strong>Booking Reference:</strong> ${escapeHtml(bookingReference)}</p>
      <h3 style="margin:24px 0 8px;">Your Booking Summary</h3>
      <table style="width:100%;border-collapse:collapse;">${buildSummaryRows(view)}</table>
      <p style="margin:16px 0 0;color:#555;">${escapeHtml(AIRPORT_NOTE)}</p>
      <h3 style="margin:24px 0 8px;">Your Contact Details</h3>
      <table style="width:100%;border-collapse:collapse;">${buildContactRows(view)}</table>
      <p style="margin-top:24px;">We appreciate your trust and will follow up with any additional ride details if needed.</p>
      <p>Thank you,<br />Luxe Motion VIP</p>
    </div>
  `;
};

export const POST: APIRoute = async ({ request }) => {
  try {
    if (!RESEND_API_KEY) {
      return new Response(JSON.stringify({ success: false, message: 'RESEND_API_KEY is not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!RESEND_FROM_EMAIL) {
      return new Response(JSON.stringify({ success: false, message: 'RESEND_FROM_EMAIL is not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!BOOKING_TO_EMAIL) {
      return new Response(JSON.stringify({ success: false, message: 'LUXE_MOTION_VIP_EMAIL is not configured.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const raw = await request.text();
    if (!raw) {
      return new Response(JSON.stringify({ success: false, message: 'Request body is empty.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      return new Response(JSON.stringify({ success: false, message: 'Invalid JSON payload.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const parsed = bookingPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ success: false, message: 'Invalid booking payload.', issues: parsed.error.issues }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const resend = new Resend(RESEND_API_KEY);
    const bookingReference = createBookingReference();
    const fullName = `${parsed.data.contact.firstName} ${parsed.data.contact.lastName}`.trim();
    const sender = `${fullName} <${RESEND_FROM_EMAIL}>`;

    await Promise.all([
      ensureSent(
        resend.emails.send({
          from: sender,
          to: [BOOKING_TO_EMAIL],
          replyTo: parsed.data.contact.email,
          subject: `New Booking Request - ${bookingReference}`,
          html: buildClientEmailHtml(bookingReference, parsed.data),
        }),
        'Client'
      ),
      ensureSent(
        resend.emails.send({
          from: sender,
          to: [parsed.data.contact.email],
          replyTo: BOOKING_TO_EMAIL,
          subject: `Your Booking Confirmation - ${bookingReference}`,
          html: buildCustomerEmailHtml(bookingReference, parsed.data),
        }),
        'Customer'
      ),
    ]);

    return new Response(JSON.stringify({ success: true, bookingRef: bookingReference }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('[booking-confirmation] error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to send booking emails',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const OPTIONS: APIRoute = async () =>
  new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
    },
  });
