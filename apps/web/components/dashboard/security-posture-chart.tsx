'use client';
import { useId } from 'react';
import { Area, AreaChart, CartesianGrid, Label, ReferenceDot, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { formatDashboardDate } from '@/lib/dashboard/format';
import type { ScorePoint } from '@/lib/dashboard/types';
import { scoreChartConfig } from './chart-config';
import { DashboardCard } from './dashboard-card';
import { DashboardChartEmpty } from './dashboard-states';
import styles from './dashboard.module.css';
export function SecurityPostureChart({ data }: { data: ScorePoint[] }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, ''),
    last = data.at(-1);
  return (
    <DashboardCard
      title="Security Posture Trend"
      className={styles.analyticsCard}
      action={<span className={styles.chartCaption}>Security score</span>}
    >
      {!last ? (
        <DashboardChartEmpty />
      ) : (
        <ChartContainer
          config={scoreChartConfig}
          className={styles.areaChart}
          role="group"
          aria-label={`Security score trend, latest ${last.score} out of 100`}
        >
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{ top: 22, left: -12, right: 18, bottom: 0 }}
          >
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-score)" stopOpacity={0.28} />
                <stop offset="100%" stopColor="var(--color-score)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeOpacity={0.42} />
            <XAxis
              dataKey="date"
              tickFormatter={(value) => formatDashboardDate(String(value))}
              tickLine={false}
              axisLine={false}
              minTickGap={28}
              tickMargin={9}
              tick={{ fontSize: 10 }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              width={36}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10 }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(_value, payload) =>
                    formatDashboardDate(String(payload?.[0]?.payload?.date ?? last.date))
                  }
                />
              }
            />
            <Area
              type="monotone"
              dataKey="score"
              fill={`url(#${id})`}
              stroke="var(--color-score)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />
            <ReferenceDot
              x={last.date}
              y={last.score}
              r={3}
              fill="var(--brand-red)"
              stroke="var(--brand-neutral)"
            >
              <Label
                value={last.score}
                position="top"
                offset={9}
                fontSize={11}
                fill="var(--brand-red)"
              />
            </ReferenceDot>
          </AreaChart>
        </ChartContainer>
      )}
    </DashboardCard>
  );
}
