export type DateRangeDays = 7 | 30 | 90;
export type AssessmentStatus = 'completed' | 'running' | 'scheduled' | 'failed' | 'canceled';
export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'open' | 'in_progress' | 'resolved';
export type AsiId = `ASI${'01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10'}`;
export type Agent = { id: string; name: string; risk: Severity };
export type Assessment = {
  id: string;
  agentId: string;
  createdAt: string;
  status: AssessmentStatus;
  executedCaseIds: string[];
};
export type Finding = {
  id: string;
  title: string;
  agentId: string;
  categoryId: AsiId;
  detectedAt: string;
  severity: Severity;
  status: FindingStatus;
};
export type ActivityKind = 'completed' | 'critical' | 'registered' | 'started' | 'report';
export type Activity = {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  occurredAt: string;
};
export type ScorePoint = { date: string; score: number };
export type DashboardDataset = {
  asOf: string;
  agents: Agent[];
  assessments: Assessment[];
  findings: Finding[];
  scores: ScorePoint[];
  activity: Activity[];
};
export type CountBucket<K extends string = string> = {
  key: K;
  label: string;
  count: number;
  percentage: number;
};
export type Metric = {
  key: 'assessments' | 'agents' | 'findings' | 'score';
  label: string;
  value: number | null;
  previous: number | null;
  trend: number | null;
  improvement: boolean;
  series: { date: string; value: number }[];
};
export type CoverageCategory = {
  id: AsiId;
  name: string;
  testable: boolean;
  executed: number;
  planned: number;
  percent: number;
};
export type Coverage = {
  assessed: number;
  testable: number;
  percent: number;
  categories: CoverageCategory[];
};
export type FindingRow = Finding & { agentName: string; categoryName: string };
export type DashboardModel = {
  range: DateRangeDays;
  asOf: string;
  from: string;
  empty: boolean;
  metrics: Metric[];
  assessmentStatus: CountBucket<AssessmentStatus>[];
  findingSeverity: CountBucket<Severity>[];
  scores: ScorePoint[];
  risk: CountBucket<Severity>[];
  agentTotal: number;
  coverage: Coverage;
  recentFindings: FindingRow[];
  activity: Activity[];
};
export type DashboardSearchItem = {
  id: string;
  type: 'Agent' | 'Assessment' | 'Finding';
  title: string;
  description: string;
  href: string;
};
