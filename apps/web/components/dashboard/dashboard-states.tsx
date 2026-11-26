import { ChartNoAxesCombined, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import styles from './dashboard.module.css';

export function DashboardChartEmpty({ message = 'No data in this period.' }: { message?: string }) {
  return (
    <div className={styles.chartEmpty}>
      <ChartNoAxesCombined size={24} aria-hidden />
      <p>{message}</p>
    </div>
  );
}
export function DashboardLoading() {
  return (
    <div className={styles.overview} role="status" aria-label="Loading dashboard">
      <Skeleton className="h-8 w-72 max-w-full" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <div className={styles.metrics}>
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
      <div className={styles.analytics}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-56 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-72 rounded-xl" />
    </div>
  );
}
export function DashboardEmpty() {
  return (
    <div className={styles.emptyState} role="status">
      <ChartNoAxesCombined size={36} aria-hidden />
      <h2>No assessment data yet</h2>
      <p>No records are available in the selected period. Choose another date range.</p>
    </div>
  );
}
export function DashboardErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className={styles.emptyState} role="alert">
      <TriangleAlert size={32} aria-hidden />
      <h1>Dashboard unavailable</h1>
      <p>We could not prepare this overview. Please try again.</p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  );
}
