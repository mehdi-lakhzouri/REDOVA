import { demoTestCatalogue } from './owasp-categories';
import type {
  CountBucket,
  DashboardDataset,
  DashboardModel,
  DashboardSearchItem,
  DateRangeDays,
  Metric,
} from './types';

const DAY = 86_400_000;
export function parseDashboardRange(value: string | string[] | undefined): DateRangeDays {
  return value === '7' ? 7 : value === '90' ? 90 : 30;
}
export function percentages(counts: number[]): number[] {
  const total = counts.reduce((sum, n) => sum + n, 0);
  if (!total) return counts.map(() => 0);
  const raw = counts.map((n) => (n * 100) / total),
    rounded = raw.map(Math.floor);
  const order = raw
    .map((n, i) => ({ i, remainder: n - rounded[i] }))
    .sort((a, b) => b.remainder - a.remainder);
  const remainder = 100 - rounded.reduce((sum, n) => sum + n, 0);
  for (let i = 0; i < remainder; i++) rounded[order[i].i]++;
  return rounded;
}
function buckets<K extends string>(
  keys: readonly K[],
  labels: string[],
  values: readonly K[],
): CountBucket<K>[] {
  const counts = keys.map((key) => values.filter((value) => value === key).length),
    parts = percentages(counts);
  return keys.map((key, i) => ({ key, label: labels[i], count: counts[i], percentage: parts[i] }));
}
export function getDashboardModel(dataset: DashboardDataset, range: DateRangeDays): DashboardModel {
  const end = Date.parse(dataset.asOf);
  if (!Number.isFinite(end)) throw new Error('Invalid dashboard snapshot');
  const from = end - range * DAY,
    previousStart = from - range * DAY;
  const within = (value: string, start = from, stop = end) =>
    Date.parse(value) > start && Date.parse(value) <= stop;
  const current = dataset.assessments.filter((item) => within(item.createdAt));
  const previous = dataset.assessments.filter((item) =>
    within(item.createdAt, previousStart, from),
  );
  const findings = dataset.findings.filter((item) => within(item.detectedAt));
  const previousFindings = dataset.findings.filter((item) =>
    within(item.detectedAt, previousStart, from),
  );
  const ids = new Set(current.map((item) => item.agentId));
  const selectedAgents = dataset.agents.filter((agent) => ids.has(agent.id));
  const scores = dataset.scores
    .filter((item) => within(item.date))
    .sort((a, b) => a.date.localeCompare(b.date));
  const previousScore =
    dataset.scores
      .filter((item) => within(item.date, previousStart, from))
      .sort((a, b) => b.date.localeCompare(a.date))[0]?.score ?? null;
  const score = scores.at(-1)?.score ?? null;
  const values = [current.length, selectedAgents.length, findings.length, score];
  const oldValues = [
    previous.length,
    new Set(previous.map((item) => item.agentId)).size,
    previousFindings.length,
    previousScore,
  ];
  const days = Array.from({ length: range }, (_, i) =>
    new Date(from + (i + 1) * DAY).toISOString(),
  );
  const metrics = (['assessments', 'agents', 'findings', 'score'] as const).map(
    (key, i): Metric => {
      const old = oldValues[i],
        value = values[i];
      const trend =
        old === null || old === 0 || value === null
          ? null
          : Math.round(((value - old) * 100) / old);
      const series = days.map((date) => {
        const stop = Date.parse(date),
          start = stop - DAY;
        const rows = current.filter((item) => within(item.createdAt, start, stop));
        const daily =
          key === 'assessments'
            ? rows.length
            : key === 'agents'
              ? new Set(rows.map((item) => item.agentId)).size
              : key === 'findings'
                ? findings.filter((item) => within(item.detectedAt, start, stop)).length
                : (scores.filter((item) => Date.parse(item.date) <= stop).at(-1)?.score ?? 0);
        return { date, value: daily };
      });
      return {
        key,
        label: ['Total assessments', 'AI agents tested', 'Vulnerabilities found', 'Security score'][
          i
        ],
        value,
        previous: old,
        trend,
        improvement: trend !== null && (key === 'findings' ? trend < 0 : trend >= 0),
        series,
      };
    },
  );
  const executed = new Set(
    current.filter((item) => item.status === 'completed').flatMap((item) => item.executedCaseIds),
  );
  const categories = demoTestCatalogue.map((category) => {
    const count = category.caseIds.filter((id) => executed.has(id)).length;
    return {
      id: category.id,
      name: category.name,
      testable: category.testable,
      executed: count,
      planned: category.caseIds.length,
      percent: Math.round((count * 100) / category.caseIds.length),
    };
  });
  const testable = categories.filter((category) => category.testable).length;
  const assessed = categories.filter(
    (category) => category.testable && category.executed > 0,
  ).length;
  return {
    range,
    asOf: dataset.asOf,
    from: new Date(from + DAY).toISOString(),
    empty: !current.length && !findings.length && !scores.length,
    metrics,
    assessmentStatus: buckets(
      ['completed', 'running', 'scheduled', 'failed', 'canceled'],
      ['Completed', 'Running', 'Scheduled', 'Failed', 'Canceled'],
      current.map((item) => item.status),
    ),
    findingSeverity: buckets(
      ['critical', 'high', 'medium', 'low'],
      ['Critical', 'High', 'Medium', 'Low'],
      findings.map((item) => item.severity),
    ),
    risk: buckets(
      ['critical', 'high', 'medium', 'low'],
      ['Critical', 'High', 'Medium', 'Low'],
      selectedAgents.map((item) => item.risk),
    ),
    agentTotal: selectedAgents.length,
    scores,
    coverage: {
      assessed,
      testable,
      percent: testable ? Math.round((assessed * 100) / testable) : 0,
      categories,
    },
    recentFindings: findings
      .slice()
      .sort((a, b) => b.detectedAt.localeCompare(a.detectedAt))
      .slice(0, 5)
      .map((item) => ({
        ...item,
        agentName:
          dataset.agents.find((agent) => agent.id === item.agentId)?.name ?? 'Unknown agent',
        categoryName:
          demoTestCatalogue.find((category) => category.id === item.categoryId)?.name ??
          item.categoryId,
      })),
    activity: dataset.activity
      .filter((item) => within(item.occurredAt))
      .sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
      .slice(0, 5),
  };
}

export function getDashboardSearchItems(dataset: DashboardDataset): DashboardSearchItem[] {
  return [
    ...dataset.agents.map((item) => ({
      id: item.id,
      type: 'Agent' as const,
      title: item.name,
      description: `${item.risk} risk · demo`,
      href: '/dashboard/agents',
    })),
    ...dataset.assessments
      .filter((item) => item.id.startsWith('ASM'))
      .map((item) => ({
        id: item.id,
        type: 'Assessment' as const,
        title: item.id,
        description: `${dataset.agents.find((agent) => agent.id === item.agentId)?.name ?? 'Agent'} · ${item.status}`,
        href: '/dashboard/assessments',
      })),
    ...dataset.findings
      .filter((item) => item.id.startsWith('FND'))
      .map((item) => ({
        id: item.id,
        type: 'Finding' as const,
        title: item.title,
        description: `${item.id} · ${item.severity}`,
        href: '/dashboard/findings',
      })),
  ];
}
