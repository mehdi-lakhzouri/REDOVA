import { Suspense, type ReactNode } from 'react';
import { cookies } from 'next/headers';
import { DashboardShell } from '@/components/layout/dashboard-shell';
import { WorkspaceHome } from '@/components/onboarding/workspace-home';
import { SIDEBAR_PREFERENCE_COOKIE, sidebarDefaultOpen } from '@/lib/sidebar-preference';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { demoDashboardData } from '@/lib/dashboard/mock-data';
import { getDashboardSearchItems } from '@/lib/dashboard/selectors';

async function PersistedWorkspaceShell({ children }: { children: ReactNode }) {
  const stored = (await cookies()).get(SIDEBAR_PREFERENCE_COOKIE)?.value;
  return (
    <WorkspaceHome>
      {/* Visual-reference count only; the shell accepts a real count when Findings is integrated. */}
      <DashboardShell
        defaultOpen={sidebarDefaultOpen(stored)}
        findingsCount={12}
        header={
          <DashboardHeader
            searchItems={getDashboardSearchItems(demoDashboardData)}
            activity={demoDashboardData.activity}
            asOf={demoDashboardData.asOf}
          />
        }
      >
        {children}
      </DashboardShell>
    </WorkspaceHome>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div
          className="grid min-h-svh place-items-center bg-brand-deep text-brand-neutral"
          role="status"
        >
          Loading workspace…
        </div>
      }
    >
      <PersistedWorkspaceShell>{children}</PersistedWorkspaceShell>
    </Suspense>
  );
}
