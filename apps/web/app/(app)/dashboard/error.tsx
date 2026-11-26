'use client';
import { DashboardErrorState } from '@/components/dashboard/dashboard-states';
export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <DashboardErrorState onRetry={reset} />;
}
