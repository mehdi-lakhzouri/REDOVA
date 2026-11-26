'use client';

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from '@/components/ui/sidebar';
import { SidebarBrand } from '@/components/brand/sidebar-brand';
import { SidebarNavigation } from './sidebar-navigation';
import { SidebarPromoCard } from './sidebar-promo-card';
import { SidebarToggle } from './sidebar-toggle';
import styles from './dashboard-sidebar.module.css';

export function AppSidebar({ findingsCount }: { findingsCount?: number }) {
  return (
    <Sidebar
      id="redova-app-sidebar"
      aria-label="REDOVA workspace navigation"
      collapsible="icon"
      className={`dark ${styles.sidebar}`}
    >
      <SidebarHeader className={styles.header}>
        <SidebarBrand
          href="/dashboard"
          appearance="dark"
          label="REDOVA dashboard"
          className={styles.brand}
        />
      </SidebarHeader>
      <SidebarContent className={styles.sidebarContent}>
        <SidebarNavigation findingsCount={findingsCount} />
        <div className={styles.promoSlot}>
          <SidebarPromoCard />
        </div>
      </SidebarContent>
      <SidebarFooter className={styles.footer}>
        <SidebarToggle />
      </SidebarFooter>
    </Sidebar>
  );
}
