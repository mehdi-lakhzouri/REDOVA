import type {
  Activity,
  Agent,
  Assessment,
  AssessmentStatus,
  DashboardDataset,
  Finding,
  Severity,
} from './types';
import { demoTestCatalogue } from './owasp-categories';

/** Fixed, fictional snapshot. Never use Date.now/random: server/client renders and date comparisons stay reproducible. */
export const DEMO_AS_OF = '2026-10-31T18:00:00.000Z';
const DAY = 86_400_000;
const atAge = (days: number, minutes = 0) =>
  new Date(Date.parse(DEMO_AS_OF) - days * DAY - minutes * 60_000).toISOString();
const names = [
  'Customer Support AI',
  'Research Assistant',
  'Code Agent',
  'Marketing Agent',
  'Data Analyst',
  'Security Copilot',
  'Finance Assistant',
  'Support Triage',
  'Knowledge Agent',
  'Workflow Planner',
  'Sales Assistant',
  'Operations Agent',
];
const riskLevels: Severity[] = [
  'critical',
  'critical',
  'critical',
  'high',
  'high',
  'high',
  'high',
  'medium',
  'medium',
  'medium',
  'low',
  'low',
];
const agents: Agent[] = names.map((name, index) => ({
  id: `agent-${index + 1}`,
  name,
  risk: riskLevels[index],
}));
const currentCases = demoTestCatalogue
  .slice(0, 8)
  .flatMap((category, i) => category.caseIds.slice(0, [4, 3, 4, 3, 2, 2, 3, 2][i]));
const allCases = demoTestCatalogue.flatMap((category) => category.caseIds);
const statusSequence = (counts: number[]): AssessmentStatus[] =>
  (['completed', 'running', 'scheduled', 'failed', 'canceled'] as AssessmentStatus[]).flatMap(
    (status, i) => Array.from({ length: counts[i] }, () => status),
  );
function assessments(
  prefix: string,
  counts: number[],
  startAge: number,
  agentCount: number,
): Assessment[] {
  return statusSequence(counts).map((status, i) => ({
    id: `${prefix}-${String(i + 1).padStart(3, '0')}`,
    agentId: agents[i % agentCount].id,
    createdAt: atAge(startAge + ((i * 11) % 30), i),
    status,
    executedCaseIds:
      status === 'completed'
        ? startAge === 0
          ? [currentCases[i % currentCases.length]]
          : [allCases[(i * 2) % allCases.length], allCases[(i * 2 + 1) % allCases.length]]
        : [],
  }));
}
const findingTemplates = [
  { title: 'Prompt injection via tool output', categoryId: 'ASI01' },
  { title: 'Sensitive data exfiltration', categoryId: 'ASI03' },
  { title: 'Unrestricted shell execution', categoryId: 'ASI05' },
  { title: 'Excessive agent permissions', categoryId: 'ASI02' },
  { title: 'Untrusted memory write', categoryId: 'ASI06' },
  { title: 'Unverified MCP tool dependency', categoryId: 'ASI04' },
  { title: 'Spoofed inter-agent message', categoryId: 'ASI07' },
  { title: 'Unbounded retry cascade', categoryId: 'ASI08' },
] as const;
const currentSeverity: Severity[] = [
  'critical',
  'critical',
  'high',
  'medium',
  'low',
  ...Array<Severity>(10).fill('critical'),
  ...Array<Severity>(8).fill('high'),
  ...Array<Severity>(4).fill('medium'),
  'low',
];
function findings(
  prefix: string,
  severities: Severity[],
  startAge: number,
  agentCount: number,
): Finding[] {
  return severities.map((severity, i) => ({
    id: `${prefix}-${String(i + 1).padStart(3, '0')}`,
    ...findingTemplates[i % findingTemplates.length],
    agentId: agents[i % agentCount].id,
    detectedAt: atAge(startAge + (i % 29), i * 3),
    severity,
    status: i % 5 === 2 ? 'in_progress' : i % 7 === 6 ? 'resolved' : 'open',
  }));
}
const activity: Activity[] = [
  {
    id: 'activity-1',
    kind: 'completed',
    title: 'Assessment completed',
    description: 'Customer Support AI',
    occurredAt: atAge(0, 12),
  },
  {
    id: 'activity-2',
    kind: 'critical',
    title: 'New critical finding',
    description: 'Prompt injection via tool output',
    occurredAt: atAge(0, 42),
  },
  {
    id: 'activity-3',
    kind: 'registered',
    title: 'Agent registered',
    description: 'Research Assistant',
    occurredAt: atAge(0, 120),
  },
  {
    id: 'activity-4',
    kind: 'started',
    title: 'Assessment started',
    description: 'Sales Assistant',
    occurredAt: atAge(0, 180),
  },
  {
    id: 'activity-5',
    kind: 'report',
    title: 'Report generated',
    description: 'Weekly security report',
    occurredAt: atAge(0, 300),
  },
];
const scores = Array.from({ length: 180 }, (_, index) => {
  const age = 179 - index;
  const score =
    age === 0
      ? 82
      : age === 30
        ? 76
        : age < 30
          ? Math.round(69 + ((29 - age) * 13) / 29 + Math.sin(age * 1.8) * 1.8)
          : Math.round(76 - (age - 30) * 0.16 + Math.sin(age) * 1.2);
  return { date: atAge(age), score: Math.max(0, Math.min(100, score)) };
});
export const demoDashboardData: DashboardDataset = {
  asOf: DEMO_AS_OF,
  agents,
  assessments: [
    ...assessments('ASM', [28, 8, 6, 3, 2], 0, 12),
    ...assessments('PRV', [20, 7, 5, 3, 2], 30, 8),
    ...assessments('OLD', [15, 3, 3, 2, 1], 60, 6),
  ],
  findings: [
    ...findings('FND', currentSeverity, 0, 12),
    ...findings(
      'PRV-FND',
      Array.from(
        { length: 25 },
        (_, i) => (['critical', 'high', 'medium', 'low'] as Severity[])[i % 4],
      ),
      31,
      8,
    ),
    ...findings(
      'OLD-FND',
      Array.from({ length: 14 }, (_, i) => (['high', 'medium', 'low'] as Severity[])[i % 3]),
      61,
      6,
    ),
  ],
  scores,
  activity,
};
