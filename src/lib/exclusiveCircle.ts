export interface ExclusiveCircleEventConfig {
  title: string;
  /** Date in YYYY-MM-DD (Asia/Colombo local date) */
  eventDate: string;
  /** Start time in 24h HH:mm (Asia/Colombo local time) */
  startTime: string;
  /** Duration in minutes for calendar end time */
  durationMinutes: number;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  whatsappNumber: string;
}

export interface ComputedEventDetails extends ExclusiveCircleEventConfig {
  id: string;
  dateDisplay: string;
  shortDateDisplay: string;
  timeDisplay: string;
  startIso: string;
  endIso: string;
  startUtcCompact: string;
  endUtcCompact: string;
  resolvedMapsUrl: string;
}

export const EXCLUSIVE_CIRCLE_CONSTANTS = {
  siteOrigin: 'https://mavix.lk',
  routeBase: '/exclusivecircle',
  defaultRecipient: 'Valued Guest',
} as const;

export const DEFAULT_EVENT_CONFIG: ExclusiveCircleEventConfig = {
  title: 'Mavix Official Onboarding & Welcome Session',
  eventDate: '2026-12-27',
  startTime: '11:00',
  durationMinutes: 90,
  venueName: 'Barista Nugegoda',
  venueAddress: 'Barista Nugegoda, 17 Pagoda Rd, Nugegoda 10250, Sri Lanka',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Barista+Nugegoda,+17+Pagoda+Rd,+Nugegoda+10250',
  whatsappNumber: '94714074994',
};

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toUtcCompact(date: Date): string {
  return (
    date.getUTCFullYear() +
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    'T' +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    'Z'
  );
}

export function isValidIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function isValidTime24(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function sanitizeEventConfig(
  input: Partial<ExclusiveCircleEventConfig> | null | undefined
): ExclusiveCircleEventConfig {
  const src = input ?? {};
  const title =
    typeof src.title === 'string' && src.title.trim()
      ? src.title.trim().slice(0, 120)
      : DEFAULT_EVENT_CONFIG.title;

  const eventDate =
    typeof src.eventDate === 'string' && isValidIsoDate(src.eventDate.trim())
      ? src.eventDate.trim()
      : DEFAULT_EVENT_CONFIG.eventDate;

  const startTime =
    typeof src.startTime === 'string' && isValidTime24(src.startTime.trim())
      ? src.startTime.trim()
      : DEFAULT_EVENT_CONFIG.startTime;

  const rawDuration = Number(src.durationMinutes);
  const durationMinutes =
    Number.isFinite(rawDuration) && rawDuration >= 15 && rawDuration <= 720
      ? Math.round(rawDuration)
      : DEFAULT_EVENT_CONFIG.durationMinutes;

  const venueName =
    typeof src.venueName === 'string' && src.venueName.trim()
      ? src.venueName.trim().slice(0, 120)
      : DEFAULT_EVENT_CONFIG.venueName;

  const venueAddress =
    typeof src.venueAddress === 'string' && src.venueAddress.trim()
      ? src.venueAddress.trim().slice(0, 220)
      : venueName;

  const rawMaps = typeof src.mapsUrl === 'string' ? src.mapsUrl.trim() : '';
  const mapsUrl =
    rawMaps && /^https?:\/\//i.test(rawMaps) ? rawMaps.slice(0, 500) : '';

  const rawWa =
    typeof src.whatsappNumber === 'string'
      ? src.whatsappNumber.replace(/[^\d]/g, '').slice(0, 20)
      : '';
  const whatsappNumber = rawWa || DEFAULT_EVENT_CONFIG.whatsappNumber;

  return {
    title,
    eventDate,
    startTime,
    durationMinutes,
    venueName,
    venueAddress,
    mapsUrl,
    whatsappNumber,
  };
}

export function buildAutoMapsUrl(venueName: string, venueAddress?: string): string {
  const query = (venueAddress && venueAddress.trim()) || venueName.trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function computeEventDetails(
  rawConfig?: Partial<ExclusiveCircleEventConfig> | null
): ComputedEventDetails {
  const config = sanitizeEventConfig(rawConfig);
  const [yearStr, monthStr, dayStr] = config.eventDate.split('-');
  const [hourStr, minStr] = config.startTime.split(':');

  const year = Number(yearStr);
  const monthIdx = Math.max(0, Math.min(11, Number(monthStr) - 1));
  const day = Number(dayStr);
  const hour24 = Number(hourStr);
  const minute = Number(minStr);

  const dateDisplay = `${pad2(day)}.${pad2(monthIdx + 1)}.${year}`;
  const shortDateDisplay = `${day} ${MONTHS_SHORT[monthIdx]} ${year}`;

  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const timeDisplay = `${hour12}:${pad2(minute)} ${period}`;

  // Asia/Colombo is UTC+05:30 with no DST
  const startIso = `${config.eventDate}T${config.startTime}:00+05:30`;
  const startDateObj = new Date(startIso);
  const endDateObj = new Date(startDateObj.getTime() + config.durationMinutes * 60 * 1000);
  const endIso = endDateObj.toISOString();

  const resolvedMapsUrl =
    config.mapsUrl || buildAutoMapsUrl(config.venueName, config.venueAddress);

  return {
    ...config,
    id: `mavix-onboarding-${yearStr}${monthStr}${dayStr}-${hourStr}${minStr}`,
    dateDisplay,
    shortDateDisplay,
    timeDisplay,
    startIso,
    endIso,
    startUtcCompact: toUtcCompact(startDateObj),
    endUtcCompact: toUtcCompact(endDateObj),
    resolvedMapsUrl,
  };
}

export interface ParsedRecipient {
  displayName: string;
  isCustomized: boolean;
  slug: string;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function formatWord(word: string): string {
  if (!word) return '';

  const isAllLower = word === word.toLowerCase();
  const isAllUpperLong = word.length > 2 && word === word.toUpperCase();

  if (!isAllLower && !isAllUpperLong) {
    return word;
  }

  return word
    .toLowerCase()
    .replace(/(^|['’])(\p{L})/gu, (_, prefix: string, letter: string) => {
      return `${prefix}${letter.toUpperCase()}`;
    });
}

export function formatRecipientName(raw: string): string {
  const decoded = safeDecode(raw)
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/[+_]+/g, ' ')
    .replace(/-+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!decoded) {
    return '';
  }

  return decoded
    .split(' ')
    .map(formatWord)
    .join(' ')
    .slice(0, 60)
    .trim();
}

export function toRecipientSlug(name: string): string {
  const formatted = formatRecipientName(name);
  if (!formatted) return '';

  return formatted
    .replace(/[^\p{L}\p{N}.'\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
}

export function parseRecipientParams(
  segments?: string[],
  queryName?: string | string[]
): ParsedRecipient {
  const pathJoined =
    Array.isArray(segments) && segments.length > 0
      ? segments.map(safeDecode).join(' ')
      : '';

  const rawQuery = Array.isArray(queryName) ? queryName[0] ?? '' : queryName ?? '';
  const rawCandidate = pathJoined.trim() || rawQuery.trim();
  const formatted = formatRecipientName(rawCandidate);

  if (!formatted) {
    return {
      displayName: EXCLUSIVE_CIRCLE_CONSTANTS.defaultRecipient,
      isCustomized: false,
      slug: '',
    };
  }

  return {
    displayName: formatted,
    isCustomized: true,
    slug: toRecipientSlug(formatted),
  };
}

export function buildInvitationPath(name: string): string {
  const slug = toRecipientSlug(name);
  if (!slug) return EXCLUSIVE_CIRCLE_CONSTANTS.routeBase;
  return `${EXCLUSIVE_CIRCLE_CONSTANTS.routeBase}/${encodeURIComponent(slug)}`;
}

export function buildInvitationUrl(name: string, origin?: string): string {
  const baseOrigin = (origin || EXCLUSIVE_CIRCLE_CONSTANTS.siteOrigin).replace(/\/$/, '');
  return `${baseOrigin}${buildInvitationPath(name)}`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildIcsContent(
  recipientName: string,
  event: ComputedEventDetails
): string {
  const safeName =
    formatRecipientName(recipientName) || EXCLUSIVE_CIRCLE_CONSTANTS.defaultRecipient;
  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mavix//Exclusive Circle Official Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@mavix.lk`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${event.startUtcCompact}`,
    `DTEND:${event.endUtcCompact}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(
      `Dear ${safeName}, we are pleased to officially welcome you to Mavix. Join us for your official onboarding and welcome session.`
    )}`,
    `LOCATION:${escapeIcsText(event.venueAddress || event.venueName)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildGoogleCalendarUrl(
  recipientName: string,
  event: ComputedEventDetails
): string {
  const safeName =
    formatRecipientName(recipientName) || EXCLUSIVE_CIRCLE_CONSTANTS.defaultRecipient;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.startUtcCompact}/${event.endUtcCompact}`,
    details: `Dear ${safeName}, we are pleased to officially welcome you to Mavix. Join us for your official onboarding and welcome session.`,
    location: event.venueAddress || event.venueName,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildWhatsAppInviteShareUrl(
  recipientName: string,
  inviteUrl: string,
  event: ComputedEventDetails
): string {
  const safeName =
    formatRecipientName(recipientName) || EXCLUSIVE_CIRCLE_CONSTANTS.defaultRecipient;
  const message = [
    `Hello ${safeName},`,
    '',
    `You have received an official digital invitation to the Mavix Exclusive Circle onboarding & welcome session on ${event.shortDateDisplay} at ${event.timeDisplay} (${event.venueName}).`,
    '',
    'Open your personalized invitation here:',
    inviteUrl,
    '',
    'Warm regards,',
    'The Mavix Team',
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppRsvpUrl(
  recipientName: string,
  event: ComputedEventDetails
): string {
  const safeName =
    formatRecipientName(recipientName) || EXCLUSIVE_CIRCLE_CONSTANTS.defaultRecipient;
  const message = `Hi Mavix Team! This is ${safeName}. I am confirming my attendance for the Mavix onboarding & welcome session on ${event.dateDisplay} at ${event.timeDisplay} (${event.venueName}). Looking forward to it!`;
  return `https://wa.me/${event.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
