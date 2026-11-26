'use client';
import { Pie, PieChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import type { CountBucket } from '@/lib/dashboard/types';
import { statusChartConfig, severityChartConfig } from './chart-config';
import { DashboardChartEmpty } from './dashboard-states';
import styles from './dashboard.module.css';

export function DonutBreakdown({
  data,
  total,
  label,
  palette = 'severity',
}: {
  data: CountBucket[];
  total: number;
  label: string;
  palette?: 'status' | 'severity';
}) {
  const config: ChartConfig = palette === 'status' ? statusChartConfig : severityChartConfig;
  if (!total) return <DashboardChartEmpty />;
  const rows = data.map((item) => ({
    ...item,
    fill: config[item.key]?.color ?? 'var(--muted-foreground)',
  }));
  return (
    <div className={styles.donutBreakdown}>
      <div className={styles.donutWrap}>
        <ChartContainer
          config={config}
          className={styles.donutChart}
          initialDimension={{ width: 166, height: 166 }}
          role="group"
          aria-label={`${label}: ${total}`}
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="key" />} />
            <Pie
              data={rows}
              dataKey="count"
              nameKey="key"
              innerRadius="65%"
              outerRadius="96%"
              stroke="var(--brand-deep)"
              strokeWidth={1.5}
              isAnimationActive={false}
            />
          </PieChart>
        </ChartContainer>
        <div className={styles.donutCenter} aria-hidden>
          <strong>{total}</strong>
          <span>{label}</span>
        </div>
      </div>
      <ul className={styles.chartLegend} aria-label={`${label} breakdown`}>
        {rows.map((item) => (
          <li key={item.key}>
            <span className={styles.legendDot} style={{ background: item.fill }} aria-hidden />
            <span>{item.label}</span>
            <strong>{item.count}</strong>
            <span>{item.percentage}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
