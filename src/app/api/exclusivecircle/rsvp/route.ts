import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { formatRecipientName } from '@/lib/exclusiveCircle';
import { getComputedStoredEvent } from '@/lib/exclusiveCircleServer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RsvpPayload = {
  name?: string;
  slug?: string;
  attending?: boolean;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendWhatsAppCloudAlert(messageBody: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const notifyTo = process.env.WHATSAPP_NOTIFY_TO?.replace(/[^\d]/g, '').trim();

  if (!token || !phoneNumberId || !notifyTo) {
    return false;
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/v20.0/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: notifyTo,
          type: 'text',
          text: { body: messageBody },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.error('WhatsApp Cloud API RSVP error:', res.status, errText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('WhatsApp Cloud API request failed:', error);
    return false;
  }
}

export async function POST(request: Request) {
  let payload: RsvpPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request payload.' }, { status: 400 });
  }

  const name = formatRecipientName(typeof payload.name === 'string' ? payload.name : '');
  if (!name) {
    return NextResponse.json({ ok: false, message: 'Recipient name is required.' }, { status: 400 });
  }

  const attending = payload.attending !== false;
  const slug = typeof payload.slug === 'string' ? payload.slug.slice(0, 80) : '';
  const event = await getComputedStoredEvent();

  const submittedAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Colombo',
  });

  const statusLabel = attending ? 'Confirmed Attendance' : 'Updated Attendance (Unconfirmed)';

  const text = [
    'Exclusive Circle RSVP Update',
    '',
    `Guest Name: ${name}`,
    `RSVP Status: ${statusLabel}`,
    `Event: ${event.title}`,
    `Date & Time: ${event.dateDisplay} at ${event.timeDisplay}`,
    `Venue: ${event.venueName}`,
    slug ? `Invite Link: https://mavix.lk/exclusivecircle/${slug}` : '',
    `Timestamp (Asia/Colombo): ${submittedAt}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappNotifiedPromise = sendWhatsAppCloudAlert(text);

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE !== 'false';
  const to = process.env.CONTACT_TO || 'hello@mavix.lk';

  let emailNotified = false;

  if (host && user && pass) {
    const html = `
      <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
        <h2 style="margin: 0 0 12px; color: #0f172a;">Exclusive Circle RSVP Update</h2>
        <p style="margin: 0 0 18px;">A guest responded to their Mavix Exclusive Circle digital invitation.</p>
        <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
          <tr><td style="padding: 8px 0; font-weight: 700; width: 160px;">Guest Name</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">RSVP Status</td><td>${escapeHtml(statusLabel)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Event</td><td>${escapeHtml(event.title)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Date &amp; Time</td><td>${escapeHtml(event.dateDisplay)} · ${escapeHtml(event.timeDisplay)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: 700;">Venue</td><td>${escapeHtml(event.venueName)}</td></tr>
          ${slug ? `<tr><td style="padding: 8px 0; font-weight: 700;">Invite Link</td><td>https://mavix.lk/exclusivecircle/${escapeHtml(slug)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; font-weight: 700;">Timestamp (LK)</td><td>${escapeHtml(submittedAt)}</td></tr>
        </table>
      </div>
    `;

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      });

      await transporter.sendMail({
        from: `Mavix Exclusive Circle <${user}>`,
        to,
        subject: `RSVP ${attending ? 'Confirmed' : 'Updated'}: ${name} — Mavix Exclusive Circle`,
        text,
        html,
      });
      emailNotified = true;
    } catch (error) {
      console.error('Exclusive Circle RSVP SMTP error:', error);
    }
  }

  const whatsappNotified = await whatsappNotifiedPromise;

  return NextResponse.json({
    ok: true,
    notified: emailNotified || whatsappNotified,
    emailNotified,
    whatsappNotified,
  });
}
