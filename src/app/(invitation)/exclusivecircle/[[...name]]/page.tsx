import type { Metadata } from 'next';
import { ExclusiveCircleInvitation } from '@/components/exclusivecircle/ExclusiveCircleInvitation';
import {
  buildInvitationUrl,
  EXCLUSIVE_CIRCLE_CONSTANTS,
  parseRecipientParams,
} from '@/lib/exclusiveCircle';
import { getComputedStoredEvent } from '@/lib/exclusiveCircleServer';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: {
    name?: string[];
  };
  searchParams: {
    name?: string | string[];
  };
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ displayName, isCustomized }, event] = await Promise.all([
    Promise.resolve(parseRecipientParams(params.name, searchParams.name)),
    getComputedStoredEvent(),
  ]);

  const title = isCustomized
    ? `MAVIX — Official Invitation for ${displayName}`
    : 'MAVIX Exclusive Circle — Official Invitation';

  const description = isCustomized
    ? `Dear ${displayName}, you are cordially invited to your official Mavix onboarding & welcome session on ${event.shortDateDisplay} at ${event.timeDisplay} (${event.venueName}).`
    : `You are cordially invited to the Mavix Exclusive Circle official onboarding & welcome session on ${event.shortDateDisplay} at ${event.venueName}.`;

  const canonicalUrl = isCustomized
    ? buildInvitationUrl(displayName)
    : `${EXCLUSIVE_CIRCLE_CONSTANTS.siteOrigin}${EXCLUSIVE_CIRCLE_CONSTANTS.routeBase}`;

  return {
    title,
    description,
    robots: {
      index: false,
      follow: false,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Mavix Exclusive Circle',
      type: 'website',
      images: [
        {
          url: '/images/logo.jpg',
          width: 321,
          height: 320,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: ['/images/logo.jpg'],
    },
  };
}

export default async function ExclusiveCirclePage({ params, searchParams }: PageProps) {
  const { displayName, isCustomized, slug } = parseRecipientParams(
    params.name,
    searchParams.name
  );
  const event = await getComputedStoredEvent();

  return (
    <ExclusiveCircleInvitation
      recipientName={displayName}
      isCustomized={isCustomized}
      recipientSlug={slug}
      event={event}
    />
  );
}
