import type { CountBucket, AssessmentStatus } from '@/lib/dashboard/types';
import { DashboardCard, DashboardViewLink } from './dashboard-card';
import { DonutBreakdown } from './donut-breakdown';
import styles from './dashboard.module.css';
export function AssessmentStatusChart({ data }: { data: CountBucket<AssessmentStatus>[] }) {
  return (
    <DashboardCard
      title="Assessment Status"
      className={styles.analyticsCard}
      action={<DashboardViewLink href="/dashboard/assessments" />}
    >
      <DonutBreakdown
        data={data}
        total={data.reduce((sum, item) => sum + item.count, 0)}
        label="Total"
        palette="status"
      />
    </DashboardCard>
  );
}
