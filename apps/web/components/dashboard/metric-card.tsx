import { ArrowDown, ArrowUp, ScanEye, ShieldCheck, Shield, TriangleAlert } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { Metric } from '@/lib/dashboard/types';
import { dashboardNumber } from '@/lib/dashboard/format';
import { MetricSparkline } from './metric-sparkline';
import styles from './dashboard.module.css';

const icons = {
  assessments: ShieldCheck,
  agents: ScanEye,
  findings: TriangleAlert,
  score: Shield,
};
export function MetricCard({ metric, range }: { metric: Metric; range: number }) {
  const Icon = icons[metric.key],
    Trend = (metric.trend ?? 0) < 0 ? ArrowDown : ArrowUp;
  return (
    <Card className={styles.metricCard} data-metric={metric.key}>
      <div className={styles.metricTop}>
        <span className={styles.metricIcon} data-positive={metric.key === 'score'}>
          <Icon size={29} strokeWidth={1.8} aria-hidden />
        </span>
        <div className={styles.metricInfo}>
          <h2>{metric.label}</h2>
          <div className={styles.metricValues}>
            <p data-slot="metric-value">
              {metric.value === null ? '—' : dashboardNumber.format(metric.value)}
              {metric.key === 'score' && metric.value !== null && <span>/100</span>}
            </p>
            {metric.trend !== null && (
              <span
                className={styles.trend}
                data-positive={metric.improvement}
                aria-label={`${metric.trend < 0 ? 'Down' : 'Up'} ${Math.abs(metric.trend)} percent compared with previous period`}
              >
                <Trend size={12} aria-hidden />
                {Math.abs(metric.trend)}%
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={styles.metricBottom}>
        <MetricSparkline series={metric.series} />
        <span>{metric.trend === null ? 'No prior period' : `vs. previous ${range} days`}</span>
      </div>
    </Card>
  );
}
