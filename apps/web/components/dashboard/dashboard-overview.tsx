import type { DashboardModel } from '@/lib/dashboard/types';
import { DashboardHero } from './dashboard-hero';
import { MetricCard } from './metric-card';
import { AssessmentStatusChart } from './assessment-status-chart';
import { FindingsSeverityChart } from './findings-severity-chart';
import { SecurityPostureChart } from './security-posture-chart';
import { OwaspCoverageCard } from './owasp-coverage-card';
import { AgentRiskChart } from './agent-risk-chart';
import { RecentFindingsTable } from './recent-findings-table';
import { RecentActivityFeed } from './recent-activity-feed';
import { DashboardEmpty } from './dashboard-states';
import styles from './dashboard.module.css';

/** Server-rendered composition; only chart and interaction leaves become client components. */
export function DashboardOverview({ model }: { model: DashboardModel }) {
  return (
    <div className={styles.overview} data-demo-dashboard>
      <DashboardHero range={model.range} asOf={model.asOf} />
      {model.empty ? (
        <DashboardEmpty />
      ) : (
        <>
          <section className={styles.metrics} aria-label="Demo metrics">
            {model.metrics.map((metric) => (
              <MetricCard key={metric.key} metric={metric} range={model.range} />
            ))}
          </section>
          <section className={styles.analytics} aria-label="Demo assessment analytics">
            <AssessmentStatusChart data={model.assessmentStatus} />
            <FindingsSeverityChart data={model.findingSeverity} />
            <SecurityPostureChart data={model.scores} />
          </section>
          <section className={styles.insights} aria-label="Demo coverage and agent risk">
            <OwaspCoverageCard coverage={model.coverage} />
            <AgentRiskChart data={model.risk} total={model.agentTotal} />
          </section>
          <section className={styles.recent} aria-label="Demo findings and activity">
            <RecentFindingsTable findings={model.recentFindings} />
            <RecentActivityFeed activity={model.activity} asOf={model.asOf} />
          </section>
        </>
      )}
    </div>
  );
}
