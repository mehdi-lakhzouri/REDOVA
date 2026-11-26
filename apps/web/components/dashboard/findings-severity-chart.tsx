'use client';
import { useId } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { CountBucket, Severity } from '@/lib/dashboard/types';
import { severityChartConfig } from './chart-config';
import { DashboardCard, DashboardViewLink } from './dashboard-card';
import { DashboardChartEmpty } from './dashboard-states';
import styles from './dashboard.module.css';
export function FindingsSeverityChart({ data }: { data: CountBucket<Severity>[] }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const total = data.reduce((sum, item) => sum + item.count, 0),
    top = Math.max(5, Math.ceil((Math.max(...data.map((item) => item.count)) * 1.25) / 5) * 5);
  return (
    <DashboardCard
      title="Findings by Severity"
      className={styles.analyticsCard}
      action={<DashboardViewLink href="/dashboard/findings" />}
    >
      {!total ? (
        <DashboardChartEmpty />
      ) : (
        <ChartContainer
          config={severityChartConfig}
          className={styles.barChart}
          role="group"
          aria-label={`${total} findings by severity`}
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 22, right: 4, bottom: 0, left: -12 }}
          >
            <defs>
              {data.map((item) => (
                <linearGradient key={item.key} id={`${id}-${item.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={`var(--color-${item.key})`} stopOpacity={1} />
                  <stop offset="100%" stopColor={`var(--color-${item.key})`} stopOpacity={0.65} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid stroke="var(--border)" strokeOpacity={0.42} vertical />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              interval={0}
              tickMargin={9}
            />
            <YAxis
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10 }}
              width={36}
              domain={[0, top]}
            />
            <ChartTooltip
              content={<ChartTooltipContent hideLabel nameKey="key" />}
              cursor={{ fill: 'var(--muted)', opacity: 0.2 }}
            />
            <Bar dataKey="count" radius={[3, 3, 0, 0]} maxBarSize={49} isAnimationActive={false}>
              {data.map((item) => (
                <Cell key={item.key} fill={`url(#${id}-${item.key})`} />
              ))}
              <LabelList
                dataKey="count"
                position="top"
                offset={7}
                fill="var(--brand-neutral)"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </DashboardCard>
  );
}
