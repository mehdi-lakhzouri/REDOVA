import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DashboardPlaceholder } from '@/components/layout/dashboard-placeholder';
import {
  dashboardNavigation,
  dashboardPlaceholderTitle,
  newAssessmentHref,
} from '@/config/dashboard-navigation';

type Props = { params: Promise<{ section: string[] }> };
// Only named navigation destinations are generated; no product feature is implemented here.
export function generateStaticParams() {
  return [
    ...dashboardNavigation.filter((item) => item.id !== 'dashboard').map((item) => item.href),
    newAssessmentHref,
  ].map((href) => ({ section: href.slice('/dashboard/'.length).split('/') }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title:
      dashboardPlaceholderTitle(`/dashboard/${(await params).section.join('/')}`) ?? 'Workspace',
    robots: { index: false, follow: false },
  };
}
export default async function DashboardSectionPage({ params }: Props) {
  const title = dashboardPlaceholderTitle(`/dashboard/${(await params).section.join('/')}`);
  if (!title) notFound();
  return <DashboardPlaceholder title={title} />;
}
