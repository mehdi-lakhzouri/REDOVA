import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import styles from './dashboard.module.css';

export function DashboardCard({
  title,
  children,
  action,
  className = '',
  id,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Card className={`${styles.card} ${className}`} id={id}>
      <div className={styles.cardHeading}>
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}
export function DashboardViewLink({ href, label = 'View all' }: { href: string; label?: string }) {
  return (
    <Link href={href} className={styles.viewLink}>
      {label}
      <ArrowRight size={13} aria-hidden />
    </Link>
  );
}
