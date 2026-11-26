'use client';
import { useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { CalendarDays, ChevronDown, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import type { DateRangeDays } from '@/lib/dashboard/types';
import styles from './dashboard.module.css';

export function DateRangeSelector({ range }: { range: DateRangeDays }) {
  const router = useRouter(),
    pathname = usePathname(),
    params = useSearchParams();
  const [pending, startTransition] = useTransition();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className={styles.dateSelect}
            aria-label={`Date range: last ${range} days`}
            disabled={pending}
            aria-busy={pending}
          />
        }
      >
        {pending ? (
          <LoaderCircle className="animate-spin" size={16} aria-hidden />
        ) : (
          <CalendarDays size={16} aria-hidden />
        )}
        <span>Last {range} days</span>
        <ChevronDown size={14} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`dark ${styles.menuPopup}`}>
        <DropdownMenuRadioGroup
          value={String(range)}
          onValueChange={(value) => {
            if (!['7', '30', '90'].includes(value)) return;
            const next = new URLSearchParams(params.toString());
            next.set('range', value);
            startTransition(() => router.replace(`${pathname}?${next}`, { scroll: false }));
          }}
        >
          {[7, 30, 90].map((days) => (
            <DropdownMenuRadioItem key={days} value={String(days)}>
              Last {days} days
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
