import type { Metadata } from 'next';
import { ExclusiveCircleAdmin } from '@/components/exclusivecircle/ExclusiveCircleAdmin';
import { getStoredEventConfig } from '@/lib/exclusiveCircleServer';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'MAVIX — Exclusive Circle Invitation Manager',
  description: 'Manage Exclusive Circle invitation event details and generate guest links.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ExclusiveCircleAdminPage() {
  const config = await getStoredEventConfig();
  return <ExclusiveCircleAdmin initialConfig={config} />;
}
