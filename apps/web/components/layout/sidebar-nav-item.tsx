'use client';

import Link from 'next/link';
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { DashboardNavigationItem } from '@/config/dashboard-navigation';
import styles from './dashboard-sidebar.module.css';

export function SidebarNavItem({
  item,
  active,
  count,
}: {
  item: DashboardNavigationItem;
  active: boolean;
  count?: number;
}) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === 'collapsed' && !isMobile;
  const Icon = item.icon;
  const badgeCount =
    typeof count === 'number' && Number.isFinite(count) && Math.floor(count) > 0
      ? Math.floor(count)
      : null;
  const badgeLabel = badgeCount ? `${badgeCount} findings` : undefined;
  return (
    <SidebarMenuItem className={styles.navItem}>
      <Tooltip>
        <SidebarMenuButton
          size="lg"
          isActive={active}
          data-collapsed={collapsed}
          aria-current={active ? 'page' : undefined}
          aria-label={badgeLabel ? `${item.label}, ${badgeLabel}` : item.label}
          className={`${styles.navLink} group-data-[collapsible=icon]:size-[52px]! group-data-[collapsible=icon]:p-0!`}
          render={
            <TooltipTrigger
              disabled={!collapsed}
              render={<Link href={item.href} onClick={() => setOpenMobile(false)} />}
            />
          }
        >
          <Icon aria-hidden className={styles.navIcon} size={22} strokeWidth={1.75} />
          <span className={styles.navLabel}>{item.label}</span>
        </SidebarMenuButton>
        <TooltipContent hidden={!collapsed} side="right" sideOffset={12} className={styles.tooltip}>
          {item.label}
          {badgeCount ? ` · ${badgeLabel}` : ''}
        </TooltipContent>
      </Tooltip>
      {badgeCount && (
        <span
          aria-hidden
          data-slot="sidebar-notification-badge"
          className={styles.badge}
          data-collapsed={collapsed}
        >
          {badgeCount > 99 ? '99+' : badgeCount}
        </span>
      )}
    </SidebarMenuItem>
  );
}
