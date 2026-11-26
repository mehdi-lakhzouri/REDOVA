import type { DateRangeDays } from '@/lib/dashboard/types';
import { formatDashboardDate } from '@/lib/dashboard/format';
import { DateRangeSelector } from './date-range-selector';
import styles from './dashboard.module.css';

export function DashboardHero({ range, asOf }: { range: DateRangeDays; asOf: string }) {
  return (
    <section className={styles.hero} aria-labelledby="dashboard-heading">
      <div>
        <div className={styles.eyebrow}>
          <span>DASHBOARD</span>
          <span className={styles.demoBadge}>DEMO DATA</span>
          <span className={styles.snapshotDate}>Snapshot {formatDashboardDate(asOf, true)}</span>
        </div>
        <h1 id="dashboard-heading">
          Secure AI Agents. <span>Confidently.</span>
        </h1>
        <p>
          Continuously test, validate, and strengthen your AI agents against real-world threats.
        </p>
      </div>
      <DateRangeSelector range={range} />
    </section>
  );
}
