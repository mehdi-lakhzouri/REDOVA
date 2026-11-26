'use client';
import { Line, LineChart } from 'recharts';
import { ChartContainer } from '@/components/ui/chart';
import { sparklineChartConfig } from './chart-config';
import styles from './dashboard.module.css';

export function MetricSparkline({ series }: { series: { date: string; value: number }[] }) {
  return (
    <ChartContainer config={sparklineChartConfig} className={styles.sparkline} aria-hidden>
      <LineChart
        data={series}
        margin={{ top: 3, right: 0, left: 0, bottom: 2 }}
        accessibilityLayer={false}
      >
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--color-value)"
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
