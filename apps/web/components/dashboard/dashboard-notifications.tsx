'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import type { Activity } from '@/lib/dashboard/types';
import { formatActivityAge } from '@/lib/dashboard/format';
import styles from './dashboard.module.css';

export function DashboardNotifications({ activity, asOf }: { activity: Activity[]; asOf: string }) {
  const [read, setRead] = useState(false),
    unread = read ? 0 : Math.min(2, activity.length);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={styles.notificationTrigger}
            aria-label={`Notifications, ${unread} unread demo notifications`}
          />
        }
      >
        <Bell size={21} strokeWidth={1.7} aria-hidden />
        {unread > 0 && <span className={styles.unreadDot} aria-hidden />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`dark ${styles.notificationsPopup}`}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            Notifications <span className={styles.miniDemo}>Demo</span>
          </DropdownMenuLabel>
          {!activity.length && <p className={styles.menuEmpty}>No notifications.</p>}
          {activity.map((item) => (
            <DropdownMenuItem
              key={item.id}
              render={<Link href="/dashboard#recent-activity" />}
              className={styles.notificationItem}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <time dateTime={item.occurredAt}>{formatActivityAge(item.occurredAt, asOf)}</time>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={!unread} onClick={() => setRead(true)}>
          <CheckCheck size={16} aria-hidden />
          Mark all as read
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
