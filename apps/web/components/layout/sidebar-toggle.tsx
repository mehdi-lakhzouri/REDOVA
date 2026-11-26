'use client';

import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import styles from './dashboard-sidebar.module.css';

export function SidebarToggle({ mobileTrigger = false }: { mobileTrigger?: boolean }) {
  const { open, openMobile, isMobile, toggleSidebar, setOpenMobile } = useSidebar();
  if (mobileTrigger)
    return (
      <Button
        type="button"
        variant="outline"
        className={styles.mobileTrigger}
        aria-label="Open navigation"
        aria-expanded={openMobile}
        aria-controls="redova-app-sidebar"
        onClick={() => setOpenMobile(true)}
      >
        <Menu size={22} strokeWidth={1.75} aria-hidden />
      </Button>
    );
  const Icon = isMobile ? X : open ? ChevronLeft : ChevronRight;
  const label = isMobile ? 'Close navigation' : open ? 'Collapse sidebar' : 'Expand sidebar';
  return (
    <Button
      type="button"
      variant="ghost"
      className={styles.toggle}
      aria-label={label}
      aria-expanded={isMobile ? openMobile : open}
      aria-controls="redova-app-sidebar"
      onClick={toggleSidebar}
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden />
      <span className={styles.toggleLabel}>
        {isMobile ? 'Close navigation' : open ? 'Collapse sidebar' : 'Expand sidebar'}
      </span>
    </Button>
  );
}
