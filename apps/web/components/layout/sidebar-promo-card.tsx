'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { newAssessmentHref } from '@/config/dashboard-navigation';
import styles from './dashboard-sidebar.module.css';

export function SidebarPromoCard() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === 'collapsed' && !isMobile;
  if (collapsed)
    return (
      <div className={styles.compactPromo}>
        <Tooltip>
          <TooltipTrigger
            render={
              <Link
                href={newAssessmentHref}
                onClick={() => setOpenMobile(false)}
                className={styles.compactCta}
                aria-label="New Assessment"
              />
            }
          >
            <Plus size={22} strokeWidth={1.75} aria-hidden />
          </TooltipTrigger>
          <TooltipContent side="right" sideOffset={12} className={styles.tooltip}>
            New Assessment
          </TooltipContent>
        </Tooltip>
      </div>
    );
  return (
    <aside className={styles.promoCard} aria-labelledby="sidebar-promo-title">
      <div className={styles.promoArtwork}>
        <Image
          src="/images/dashboard/sidebar-promo-robot.webp"
          alt=""
          fill
          sizes="220px"
          className={styles.promoImage}
        />
      </div>
      <div className={styles.promoCopy}>
        <h2 id="sidebar-promo-title">
          Test Smarter
          <br />
          AI Agents.
        </h2>
        <p>
          Find vulnerabilities
          <br />
          before they find you.
        </p>
        <Button
          className={styles.promoCta}
          nativeButton={false}
          render={<Link href={newAssessmentHref} onClick={() => setOpenMobile(false)} />}
        >
          New Assessment <ArrowRight size={17} strokeWidth={1.75} aria-hidden />
        </Button>
      </div>
    </aside>
  );
}
