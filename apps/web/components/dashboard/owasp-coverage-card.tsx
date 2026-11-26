import {
  Bot,
  Crosshair,
  Database,
  Layers,
  Network,
  Package,
  ShieldCheck,
  Terminal,
  UserCheck,
  Wrench,
  Info,
  ExternalLink,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { OWASP_AGENTIC_URL } from '@/lib/dashboard/owasp-categories';
import type { Coverage } from '@/lib/dashboard/types';
import { DashboardCard } from './dashboard-card';
import styles from './dashboard.module.css';
const icons = {
  ASI01: Crosshair,
  ASI02: Wrench,
  ASI03: ShieldCheck,
  ASI04: Package,
  ASI05: Terminal,
  ASI06: Database,
  ASI07: Network,
  ASI08: Layers,
  ASI09: UserCheck,
  ASI10: Bot,
};
export function OwaspCoverageCard({ coverage }: { coverage: Coverage }) {
  return (
    <DashboardCard
      title="OWASP Agentic AI Coverage"
      className={styles.coverageCard}
      action={
        <a
          className={styles.frameworkLink}
          href={OWASP_AGENTIC_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          View framework
          <ExternalLink size={12} aria-hidden />
        </a>
      }
    >
      <div className={styles.coverageSummary}>
        <span>
          {coverage.assessed} / {coverage.testable} testable categories assessed
        </span>
        <strong>{coverage.percent}%</strong>
      </div>
      <Progress
        value={coverage.percent}
        aria-label="Assessed OWASP categories"
        className={styles.overallProgress}
      />
      <div className={styles.coverageGrid}>
        {coverage.categories.map((category) => {
          const Icon = icons[category.id];
          return (
            <div className={styles.coverageItem} key={category.id}>
              <span className={styles.coverageIcon}>
                <Icon size={18} strokeWidth={1.7} aria-hidden />
              </span>
              <div>
                <div className={styles.coverageLabel}>
                  <span title={category.name}>
                    {category.id} · {category.name}
                  </span>
                  <span>
                    {category.executed}/{category.planned}
                  </span>
                </div>
                <Progress
                  value={category.percent}
                  className={styles.caseProgress}
                  aria-label={`${category.id}: ${category.executed} of ${category.planned} demo test cases executed`}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className={styles.coverageNote}>
        <Info size={12} aria-hidden />
        Test execution coverage only. This is not a security compliance assessment.
      </p>
    </DashboardCard>
  );
}
