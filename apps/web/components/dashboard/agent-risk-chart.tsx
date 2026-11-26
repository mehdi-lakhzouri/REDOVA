import type { CountBucket, Severity } from '@/lib/dashboard/types';
import { DashboardCard } from './dashboard-card';
import { DonutBreakdown } from './donut-breakdown';
import styles from './dashboard.module.css';
export function AgentRiskChart({ data, total }: { data: CountBucket<Severity>[]; total: number }) {
  return (
    <DashboardCard title="Agent Risk Distribution" className={styles.riskCard}>
      <DonutBreakdown data={data} total={total} label="Agents" />
    </DashboardCard>
  );
}
