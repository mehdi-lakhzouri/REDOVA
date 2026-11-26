import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DashboardOverview } from '@/components/dashboard/dashboard-overview';
import { DashboardLoading } from '@/components/dashboard/dashboard-states';
import { demoDashboardData } from '@/lib/dashboard/mock-data';
import { getDashboardModel, parseDashboardRange } from '@/lib/dashboard/selectors';

export const metadata: Metadata = { title: 'Dashboard', robots: { index: false, follow: false } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
async function OverviewFromQuery({ searchParams }: Props) {
  const { range } = await searchParams;
  return (
    <DashboardOverview model={getDashboardModel(demoDashboardData, parseDashboardRange(range))} />
  );
}
export default function DashboardPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <OverviewFromQuery searchParams={searchParams} />
    </Suspense>
  );
}
