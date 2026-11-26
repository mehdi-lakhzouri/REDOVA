import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DashboardEmpty, DashboardErrorState, DashboardLoading } from './dashboard-states';

afterEach(cleanup);
describe('dashboard recovery states', () => {
  it('announces loading and explains the empty period', () => {
    const { unmount } = render(<DashboardLoading />);
    expect(screen.getByRole('status').getAttribute('aria-label')).toBe('Loading dashboard');
    unmount();
    render(<DashboardEmpty />);
    expect(screen.getByRole('status').textContent).toContain('Choose another date range');
  });
  it('offers a keyboard-accessible retry without exposing internal errors', async () => {
    const retry = vi.fn();
    render(<DashboardErrorState onRetry={retry} />);
    expect(screen.getByRole('alert').textContent).toContain('Dashboard unavailable');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(retry).toHaveBeenCalledOnce();
  });
});
