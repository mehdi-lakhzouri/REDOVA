'use client';

import { usePathname } from 'next/navigation';
import { SidebarMenu } from '@/components/ui/sidebar';
import { dashboardNavigation, isDashboardNavigationActive } from '@/config/dashboard-navigation';
import { SidebarNavItem } from './sidebar-nav-item';
import styles from './dashboard-sidebar.module.css';

export function SidebarNavigation({ findingsCount }: { findingsCount?: number }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation" className={styles.navigation}>
      <SidebarMenu className={styles.menu}>
        {dashboardNavigation.map((item) => (
          <SidebarNavItem
            key={item.id}
            item={item}
            active={isDashboardNavigationActive(pathname, item.href)}
            count={item.id === 'findings' ? findingsCount : undefined}
          />
        ))}
      </SidebarMenu>
    </nav>
  );
}
