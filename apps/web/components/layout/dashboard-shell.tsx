'use client';

import type { CSSProperties, ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppSidebar } from './app-sidebar';
import { SidebarToggle } from './sidebar-toggle';
import styles from './dashboard-sidebar.module.css';

type DashboardShellProps = {
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  findingsCount?: number;
  header?: ReactNode;
};

export function DashboardShell({
  children,
  defaultOpen = true,
  open,
  onOpenChange,
  findingsCount,
  header,
}: DashboardShellProps) {
  return (
    <TooltipProvider delay={180}>
      <SidebarProvider
        defaultOpen={defaultOpen}
        open={open}
        onOpenChange={onOpenChange}
        className={`dark ${styles.shell}`}
        style={{ '--sidebar-width': '245px', '--sidebar-width-icon': '72px' } as CSSProperties}
      >
        <a className={styles.skipLink} href="#dashboard-content">
          Skip to workspace content
        </a>
        <AppSidebar findingsCount={findingsCount} />
        <SidebarInset id="dashboard-content" tabIndex={-1} className={styles.main}>
          {header ?? <SidebarToggle mobileTrigger />}
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
