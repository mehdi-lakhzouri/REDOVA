import {
  Bot,
  ChartNoAxesColumn,
  FileWarning,
  FlaskConical,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export type DashboardNavigationItem = {
  readonly id: string;
  readonly label: string;
  readonly href: `/dashboard${string}`;
  readonly icon: LucideIcon;
  readonly badge?: 'findings';
};

export const dashboardNavigation = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { id: 'agents', label: 'AI Agents', href: '/dashboard/agents', icon: Bot },
  { id: 'assessments', label: 'Assessments', href: '/dashboard/assessments', icon: ShieldCheck },
  {
    id: 'findings',
    label: 'Findings',
    href: '/dashboard/findings',
    icon: FileWarning,
    badge: 'findings',
  },
  { id: 'labs', label: 'Labs', href: '/dashboard/labs', icon: FlaskConical },
  { id: 'reports', label: 'Reports', href: '/dashboard/reports', icon: ChartNoAxesColumn },
  { id: 'settings', label: 'Settings', href: '/dashboard/settings', icon: Settings },
] as const satisfies readonly DashboardNavigationItem[];

export const newAssessmentHref = '/dashboard/assessments/new';

/** Segment boundaries prevent /agents-other from highlighting AI Agents. */
export function isDashboardNavigationActive(pathname: string, href: string): boolean {
  return pathname === href || (href !== '/dashboard' && pathname.startsWith(`${href}/`));
}

/** Used only by neutral route placeholders, never by a feature implementation. */
export function dashboardPlaceholderTitle(pathname: string): string | null {
  if (pathname === newAssessmentHref) return 'New Assessment';
  return dashboardNavigation.find((item) => item.href === pathname)?.label ?? null;
}
