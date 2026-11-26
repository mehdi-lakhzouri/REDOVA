'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { BrandLogo } from './brand-logo';
import { useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

/** Place in SidebarHeader under SidebarProvider. Mobile drawers retain the full logo. */
export function SidebarBrand({
  href = '/',
  className,
  appearance = 'auto',
  label = 'REDOVA — Accueil',
}: {
  href?: string;
  className?: string;
  appearance?: ComponentProps<typeof BrandLogo>['appearance'];
  label?: string;
}) {
  const { state, isMobile } = useSidebar();
  const collapsed = state === 'collapsed' && !isMobile;
  return (
    <Link
      href={href}
      aria-label={label}
      data-collapsed={collapsed}
      className={cn(
        'flex min-h-11 items-center overflow-hidden rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar',
        collapsed ? 'justify-center' : 'px-2',
        className,
      )}
    >
      <BrandLogo
        variant={collapsed ? 'mark' : 'horizontal'}
        appearance={appearance}
        preload
        decorative
        className={collapsed ? 'w-8' : 'w-44 max-w-full'}
      />
    </Link>
  );
}
