import { describe, expect, it } from 'vitest';
import { dashboardPlaceholderTitle, isDashboardNavigationActive } from './dashboard-navigation';

describe('dashboard navigation route boundaries', () => {
  it('marks only Dashboard active at the workspace root', () => {
    expect(isDashboardNavigationActive('/dashboard', '/dashboard')).toBe(true);
    expect(isDashboardNavigationActive('/dashboard/agents', '/dashboard')).toBe(false);
  });
  it('keeps Assessments active on the creation placeholder', () => {
    expect(
      isDashboardNavigationActive('/dashboard/assessments/new', '/dashboard/assessments'),
    ).toBe(true);
    expect(dashboardPlaceholderTitle('/dashboard/assessments/new')).toBe('New Assessment');
  });
  it('does not confuse sibling prefixes with route segments', () => {
    expect(isDashboardNavigationActive('/dashboard/agents-other', '/dashboard/agents')).toBe(false);
    expect(
      isDashboardNavigationActive('/dashboard/assessments-archived', '/dashboard/assessments'),
    ).toBe(false);
    expect(dashboardPlaceholderTitle('/dashboard/unknown')).toBeNull();
  });
});
