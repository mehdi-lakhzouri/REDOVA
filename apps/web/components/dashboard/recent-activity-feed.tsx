import { CircleCheck, FileText, Fingerprint, Play, TriangleAlert } from 'lucide-react';
import type { Activity } from '@/lib/dashboard/types';
import { formatActivityAge, formatDashboardDate } from '@/lib/dashboard/format';
import { DashboardCard, DashboardViewLink } from './dashboard-card';
import { DashboardChartEmpty } from './dashboard-states';
import styles from './dashboard.module.css';
const icons = {
  completed: CircleCheck,
  critical: TriangleAlert,
  registered: Fingerprint,
  started: Play,
  report: FileText,
};
export function RecentActivityFeed({ activity, asOf }: { activity: Activity[]; asOf: string }) {
  return (
    <DashboardCard
      title="Recent Activity"
      id="recent-activity"
      className={styles.activityCard}
      action={<DashboardViewLink href="/dashboard/reports" />}
    >
      {activity.length ? (
        <ol className={styles.activityList}>
          {activity.map((item) => {
            const Icon = icons[item.kind];
            return (
              <li key={item.id}>
                <span className={styles.activityIcon} data-kind={item.kind}>
                  <Icon size={17} strokeWidth={1.7} aria-hidden />
                </span>
                <div>
                  <p>{item.title}</p>
                  <span>{item.description}</span>
                </div>
                <time dateTime={item.occurredAt} title={formatDashboardDate(item.occurredAt, true)}>
                  {formatActivityAge(item.occurredAt, asOf)}
                </time>
              </li>
            );
          })}
        </ol>
      ) : (
        <DashboardChartEmpty message="No activity in this period." />
      )}
    </DashboardCard>
  );
}
