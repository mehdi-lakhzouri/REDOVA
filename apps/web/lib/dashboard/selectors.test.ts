import { describe, expect, it } from 'vitest';
import { demoDashboardData } from './mock-data';
import { demoTestCatalogue } from './owasp-categories';
import { getDashboardModel, getDashboardSearchItems, parseDashboardRange, percentages } from './selectors';
import type { DashboardDataset, DateRangeDays } from './types';

describe('dashboard demo calculations', () => {
  it('reconciles the default KPIs and their previous-period comparisons', () => {
    const model = getDashboardModel(demoDashboardData, 30);
    expect(model.metrics.map(({ value }) => value)).toEqual([47, 12, 28, 82]);
    expect(model.metrics.map(({ previous }) => previous)).toEqual([37, 8, 25, 76]);
    expect(model.metrics.map(({ trend }) => trend)).toEqual([27, 50, 12, 8]);
    expect(model.metrics.map(({ improvement }) => improvement)).toEqual([true, true, false, true]);
    expect(model.assessmentStatus.map(({ count }) => count)).toEqual([28, 8, 6, 3, 2]);
    expect(model.findingSeverity.map(({ count }) => count)).toEqual([12, 9, 5, 2]);
    expect(model.risk.map(({ count }) => count)).toEqual([3, 4, 3, 2]);
    expect(model.recentFindings).toHaveLength(5);
    expect(model.activity.map(({ kind }) => kind)).toEqual(['completed', 'critical', 'registered', 'started', 'report']);
  });

  it.each([7, 30, 90] as DateRangeDays[])('reconciles every chart and series for %i days', (range) => {
    const model = getDashboardModel(demoDashboardData, range);
    const cutoff = Date.parse(demoDashboardData.asOf) - range * 86_400_000;
    const assessments = demoDashboardData.assessments.filter((item) => Date.parse(item.createdAt) > cutoff);
    const findings = demoDashboardData.findings.filter((item) => Date.parse(item.detectedAt) > cutoff);
    const agentCount = new Set(assessments.map(({ agentId }) => agentId)).size;
    expect(model.metrics[0].value).toBe(assessments.length);
    expect(model.metrics[1].value).toBe(agentCount);
    expect(model.metrics[2].value).toBe(findings.length);
    expect(model.metrics[3].value).toBe(model.scores.at(-1)?.score);
    expect(model.assessmentStatus.reduce((sum, item) => sum + item.count, 0)).toBe(assessments.length);
    expect(model.findingSeverity.reduce((sum, item) => sum + item.count, 0)).toBe(findings.length);
    expect(model.risk.reduce((sum, item) => sum + item.count, 0)).toBe(agentCount);
    for (const buckets of [model.assessmentStatus, model.findingSeverity, model.risk]) {
      expect(buckets.reduce((sum, item) => sum + item.percentage, 0)).toBe(100);
    }
    expect(model.metrics[0].series.reduce((sum, item) => sum + item.value, 0)).toBe(assessments.length);
    expect(model.metrics[2].series.reduce((sum, item) => sum + item.value, 0)).toBe(findings.length);
    expect(model.metrics.every(({ series }) => series.length === range)).toBe(true);
    expect(model.recentFindings.every(({ agentName }) => agentName !== 'Unknown agent')).toBe(true);
  });

  it('changes the selected records rather than just changing the range label', () => {
    const counts = ([7, 30, 90] as DateRangeDays[]).map((range) => getDashboardModel(demoDashboardData, range).metrics[0].value);
    expect(counts[0]).toBeLessThan(counts[1]!);
    expect(counts[1]).toBeLessThan(counts[2]!);
  });

  it('uses ten ASI categories and unique completed test executions for coverage', () => {
    const { coverage } = getDashboardModel(demoDashboardData, 30);
    expect(coverage.categories.map(({ id }) => id)).toEqual(Array.from({ length: 10 }, (_, i) => `ASI${String(i + 1).padStart(2, '0')}`));
    expect(coverage).toMatchObject({ assessed: 8, testable: 10, percent: 80 });
    expect(coverage.categories.reduce((sum, item) => sum + item.executed, 0)).toBe(23);
    expect(coverage.categories.reduce((sum, item) => sum + item.planned, 0)).toBe(40);
    const oneCase = demoTestCatalogue[0].caseIds[0];
    const dataset: DashboardDataset = {
      ...demoDashboardData,
      assessments: [
        { ...demoDashboardData.assessments[0], executedCaseIds: [oneCase, oneCase] },
        { ...demoDashboardData.assessments[0], id: 'other', status: 'running', executedCaseIds: demoTestCatalogue[1].caseIds },
      ],
    };
    expect(getDashboardModel(dataset, 30).coverage).toMatchObject({ assessed: 1, percent: 10 });
    expect(getDashboardModel(dataset, 30).coverage.categories[0].executed).toBe(1);
  });

  it('does not double-count a record at the current/previous window boundary', () => {
    const boundary = new Date(Date.parse(demoDashboardData.asOf) - 30 * 86_400_000).toISOString();
    const dataset = {
      ...demoDashboardData,
      assessments: [{ ...demoDashboardData.assessments[0], createdAt: boundary }],
    };
    const { metrics } = getDashboardModel(dataset, 30);
    expect(metrics[0]).toMatchObject({ value: 0, previous: 1, trend: -100 });
  });

  it('handles an empty dataset without fabricated scores, trends or NaN percentages', () => {
    const dataset: DashboardDataset = { asOf: demoDashboardData.asOf, agents: [], assessments: [], findings: [], scores: [], activity: [] };
    const model = getDashboardModel(dataset, 30);
    expect(model.empty).toBe(true);
    expect(model.metrics.map(({ value }) => value)).toEqual([0, 0, 0, null]);
    expect(model.metrics.every(({ trend }) => trend === null)).toBe(true);
    expect(model.coverage.percent).toBe(0);
    expect(model.risk.every(({ percentage }) => percentage === 0)).toBe(true);
  });

  it('validates the snapshot and rejects unrecognized ranges in favor of the default', () => {
    expect(() => getDashboardModel({ ...demoDashboardData, asOf: 'invalid' }, 30)).toThrow('Invalid dashboard snapshot');
    expect(['7', '30', '90', 'oops', undefined, ['7']].map(parseDashboardRange)).toEqual([7, 30, 90, 30, 30, 30]);
    expect(percentages([1, 1, 1])).toEqual([34, 33, 33]);
    expect(percentages([0, 0])).toEqual([0, 0]);
  });

  it('provides stable, uniquely identified search results linking to existing sections', () => {
    const items = getDashboardSearchItems(demoDashboardData);
    expect(items).toHaveLength(12 + 47 + 28);
    expect(new Set(items.map(({ id }) => id)).size).toBe(items.length);
    expect(items.every(({ href }) => ['/dashboard/agents', '/dashboard/assessments', '/dashboard/findings'].includes(href))).toBe(true);
  });
});
