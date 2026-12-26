import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import {
  computeEventDetails,
  DEFAULT_EVENT_CONFIG,
  ExclusiveCircleEventConfig,
  isValidIsoDate,
  isValidTime24,
} from '@/lib/exclusiveCircle';
import {
  getAdminPasscode,
  getStoredEventConfig,
  saveStoredEventConfig,
} from '@/lib/exclusiveCircleServer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function timingSafeMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) {
    // Compare against expected anyway to keep timing uniform
    crypto.timingSafeEqual(b, b);
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

export async function GET() {
  const config = await getStoredEventConfig();
  const event = computeEventDetails(config);
  return NextResponse.json({ ok: true, config, event });
}

interface ConfigPostBody {
  passcode?: string;
  action?: 'verify' | 'save' | 'reset';
  config?: Partial<ExclusiveCircleEventConfig>;
}

export async function POST(request: Request) {
  let body: ConfigPostBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid JSON payload.' }, { status: 400 });
  }

  const headerCode = request.headers.get('x-admin-passcode') ?? '';
  const bodyCode = typeof body.passcode === 'string' ? body.passcode : '';
  const provided = (headerCode || bodyCode).trim();
  const expected = getAdminPasscode();

  if (!provided || !timingSafeMatch(provided, expected)) {
    return NextResponse.json({ ok: false, message: 'Invalid admin passcode.' }, { status: 401 });
  }

  if (body.action === 'verify') {
    const config = await getStoredEventConfig();
    return NextResponse.json({
      ok: true,
      config,
      event: computeEventDetails(config),
    });
  }

  if (body.action === 'reset') {
    try {
      const config = await saveStoredEventConfig(DEFAULT_EVENT_CONFIG);
      return NextResponse.json({
        ok: true,
        message: 'Event details reset to defaults.',
        config,
        event: computeEventDetails(config),
      });
    } catch (err) {
      console.error('Failed to reset Exclusive Circle config:', err);
      return NextResponse.json(
        { ok: false, message: 'Could not save configuration on server.' },
        { status: 500 }
      );
    }
  }

  const incoming = body.config;
  if (!incoming || typeof incoming !== 'object') {
    return NextResponse.json({ ok: false, message: 'Missing config object.' }, { status: 400 });
  }

  if (incoming.eventDate && !isValidIsoDate(incoming.eventDate.trim())) {
    return NextResponse.json(
      { ok: false, message: 'Please provide a valid date (YYYY-MM-DD).' },
      { status: 400 }
    );
  }

  if (incoming.startTime && !isValidTime24(incoming.startTime.trim())) {
    return NextResponse.json(
      { ok: false, message: 'Please provide a valid time (HH:MM).' },
      { status: 400 }
    );
  }

  if (!incoming.venueName || !incoming.venueName.trim()) {
    return NextResponse.json({ ok: false, message: 'Venue name is required.' }, { status: 400 });
  }

  try {
    const saved = await saveStoredEventConfig(incoming);
    return NextResponse.json({
      ok: true,
      message: 'Event details saved and applied to all invitations.',
      config: saved,
      event: computeEventDetails(saved),
    });
  } catch (err) {
    console.error('Failed to save Exclusive Circle config:', err);
    return NextResponse.json(
      {
        ok: false,
        message:
          'Could not write configuration file on server. Ensure the app directory is writable.',
      },
      { status: 500 }
    );
  }
}
