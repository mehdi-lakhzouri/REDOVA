import type { AsiId } from './types';

export const OWASP_AGENTIC_URL =
  'https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/';
/** Names from the official OWASP Top 10 for Agentic Applications (2026), not a compliance standard. */
export const asiCategories = [
  { id: 'ASI01', name: 'Agent Goal Hijack' },
  { id: 'ASI02', name: 'Tool Misuse and Exploitation' },
  { id: 'ASI03', name: 'Identity and Privilege Abuse' },
  { id: 'ASI04', name: 'Agentic Supply Chain Vulnerabilities' },
  { id: 'ASI05', name: 'Unexpected Code Execution' },
  { id: 'ASI06', name: 'Memory and Context Poisoning' },
  { id: 'ASI07', name: 'Insecure Inter-Agent Communication' },
  { id: 'ASI08', name: 'Cascading Failures' },
  { id: 'ASI09', name: 'Human-Agent Trust Exploitation' },
  { id: 'ASI10', name: 'Rogue Agents' },
] as const satisfies readonly { id: AsiId; name: string }[];

/** Demo test catalogue: four explicitly testable cases per category. Execution says nothing about passing. */
export const demoTestCatalogue = asiCategories.map((category) => ({
  ...category,
  testable: true,
  caseIds: Array.from({ length: 4 }, (_, i) => `${category.id}-case-${i + 1}`),
}));
