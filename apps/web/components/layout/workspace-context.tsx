'use client';
import { createContext, useContext, type ReactNode } from 'react';
import type { OrganizationSummary } from '@/lib/onboarding/api';

const WorkspaceContext = createContext<OrganizationSummary | null>(null);
export function WorkspaceProvider({
  organization,
  children,
}: {
  organization: OrganizationSummary;
  children: ReactNode;
}) {
  return <WorkspaceContext.Provider value={organization}>{children}</WorkspaceContext.Provider>;
}
/** Shares the organization already selected by WorkspaceHome; never starts another API request. */
export const useCurrentWorkspace = () => useContext(WorkspaceContext);
