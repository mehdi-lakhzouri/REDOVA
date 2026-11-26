import type { Activity, DashboardSearchItem } from '@/lib/dashboard/types';
import { SidebarToggle } from '@/components/layout/sidebar-toggle';
import { DashboardSearch } from './dashboard-search';
import { DashboardNotifications } from './dashboard-notifications';
import { DashboardUserMenu } from './dashboard-user-menu';
import styles from './dashboard.module.css';

export function DashboardHeader({
  searchItems,
  activity,
  asOf,
}: {
  searchItems: DashboardSearchItem[];
  activity: Activity[];
  asOf: string;
}) {
  return (
    <header className={styles.header}>
      <div className={styles.mobileNavigation}>
        <SidebarToggle mobileTrigger />
      </div>
      <div className={styles.headerActions}>
        <DashboardSearch items={searchItems} />
        <span className={styles.headerSeparator} aria-hidden />
        <DashboardNotifications activity={activity} asOf={asOf} />
        <span className={styles.headerSeparator} aria-hidden />
        <DashboardUserMenu />
      </div>
    </header>
  );
}
