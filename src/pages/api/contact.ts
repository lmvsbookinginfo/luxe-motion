import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';

export const prerender = false;

const RESEND_API_KEY = import.meta.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = import.meta.env.LUXE_MOTION_VIP_EMAIL;
const RESEND_FROM_EMAIL = import.meta.env.RESEND_FROM_EMAIL;

const contactSchema = z.object({
  fullName: z.string().min(1),
  email: z.string().email(),
  phoneNumber: z.string().min(1),
  subject: z.string().min(1),
  message: z.string().min(1),
});

const buildEmailHtml = (data: z.infer<typeof contactSchema>) => `
  <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.6;">
    <h2 style="margin-bottom: 16px;">New Contact Request</h2>
    <p><strong>Name:</strong> ${data.fullName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phoneNumber}</p>
    <p><strong>Subject:</strong> ${data.subject}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message.replace(/\n/g, '<br />')}</p>
  </div>
`;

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

    if (!CONTACT_TO_EMAIL) {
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

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid payload', issues: parsed.error.issues }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const resend = new Resend(RESEND_API_KEY);
    await resend.emails.send({
      from: `${parsed.data.fullName} <${RESEND_FROM_EMAIL}>`,
      to: [CONTACT_TO_EMAIL],
      replyTo: parsed.data.email,
      subject: parsed.data.subject,
      html: buildEmailHtml(parsed.data),
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('[contact] error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to send email',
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
