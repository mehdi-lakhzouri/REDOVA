import type { ChartConfig } from '@/components/ui/chart';

export const statusChartConfig = {
  completed: { label: 'Completed', color: 'var(--brand-red)' },
  running: { label: 'Running', color: 'var(--chart-4)' },
  scheduled: { label: 'Scheduled', color: 'var(--chart-3)' },
  failed: { label: 'Failed', color: 'color-mix(in srgb, var(--brand-red) 55%, var(--brand-deep))' },
  canceled: { label: 'Canceled', color: 'var(--chart-5)' },
} satisfies ChartConfig;
export const severityChartConfig = {
  critical: { label: 'Critical', color: 'var(--brand-red)' },
  high: { label: 'High', color: 'color-mix(in srgb, var(--brand-red) 75%, var(--brand-neutral))' },
  medium: { label: 'Medium', color: 'var(--chart-4)' },
  low: { label: 'Low', color: 'var(--chart-3)' },
} satisfies ChartConfig;
export const scoreChartConfig = {
  score: { label: 'Security score', color: 'var(--brand-red)' },
} satisfies ChartConfig;
export const sparklineChartConfig = {
  value: { label: 'Daily value', color: 'var(--brand-red)' },
} satisfies ChartConfig;
