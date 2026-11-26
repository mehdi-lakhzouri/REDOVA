/** UI preference only; this cookie never grants access to a workspace. */
export const SIDEBAR_PREFERENCE_COOKIE = 'sidebar_state';
export function sidebarDefaultOpen(value: string | undefined): boolean {
  return value !== 'false';
}
