import { expect, test, type Page } from '@playwright/test';
import { mockOnboardingApi, previewOrganizationId } from './fixtures/onboarding-api';

async function workspace(page: Page, baseURL: string) {
  return mockOnboardingApi(page, baseURL, {
    organizations: [{ id: previewOrganizationId, name: 'Acme Security', slug: 'acme-security' }],
  });
}
const sidebar = (page: Page) => page.locator('#redova-app-sidebar');

test('matches expanded and collapsed widths, keeps the badge separate and persists the preference', async ({
  page,
  baseURL,
}) => {
  const { clientErrors } = await workspace(page, baseURL!);
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: 'Secure AI Agents. Confidently.' })).toBeVisible();
  await expect(sidebar(page)).toHaveCSS('width', '245px');
  await expect(
    page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link'),
  ).toHaveCount(7);
  await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.getByRole('heading', { name: 'Test Smarter AI Agents.' })).toBeVisible();
  await page.getByRole('button', { name: 'Collapse sidebar' }).click();
  await expect(sidebar(page)).toHaveCSS('width', '72px');
  await expect(page.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(page.getByRole('heading', { name: 'Test Smarter AI Agents.' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'New Assessment', exact: true })).toBeVisible();
  const findings = page.getByRole('link', { name: /^Findings/ });
  const badge = page.locator('[data-slot="sidebar-notification-badge"]');
  await expect(badge).toHaveText('12');
  const iconBox = await findings.locator('svg').boundingBox();
  const badgeBox = await badge.boundingBox();
  expect(iconBox && badgeBox).toBeTruthy();
  expect(badgeBox!.y + badgeBox!.height).toBeLessThanOrEqual(iconBox!.y);
  await page.reload();
  await expect(sidebar(page)).toHaveCSS('width', '72px');
  expect(
    (await page.context().cookies()).find((cookie) => cookie.name === 'sidebar_state')?.value,
  ).toBe('false');
  await page.getByRole('button', { name: 'Expand sidebar' }).click();
  await expect(sidebar(page)).toHaveCSS('width', '245px');
  expect(clientErrors).toEqual([]);
});

test('shows collapsed tooltips with mouse and keyboard focus, and keeps nested routes active', async ({
  page,
  baseURL,
}) => {
  await workspace(page, baseURL!);
  await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: baseURL! }]);
  await page.goto('/dashboard');
  await page.getByRole('link', { name: 'AI Agents', exact: true }).hover();
  // Base UI 1.9 uses visual hints without role=tooltip; the trigger owns the accessible name.
  await expect(page.locator('[data-slot="tooltip-content"]')).toHaveText('AI Agents');
  await page.mouse.move(500, 500);
  await page.getByRole('link', { name: 'REDOVA dashboard' }).focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).toBeFocused();
  await expect(page.locator('[data-slot="tooltip-content"]')).toHaveText('Dashboard');
  await page.getByRole('link', { name: 'New Assessment', exact: true }).click();
  await expect(page).toHaveURL('/dashboard/assessments/new');
  await expect(page.getByRole('link', { name: 'Assessments', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.getByRole('link', { name: 'Dashboard', exact: true })).not.toHaveAttribute(
    'aria-current',
  );
  await expect(page.getByRole('heading', { name: 'New Assessment' })).toBeVisible();
  await expect(sidebar(page)).toHaveCSS('width', '72px');
});

test('opens an accessible mobile drawer, closes on Escape or navigation, and keeps desktop preference', async ({
  page,
  baseURL,
}) => {
  await workspace(page, baseURL!);
  await page.context().addCookies([{ name: 'sidebar_state', value: 'false', url: baseURL! }]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/dashboard');
  const trigger = page.getByRole('button', { name: 'Open navigation' });
  await expect(trigger).toBeVisible();
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('link', { name: 'AI Agents', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('link', { name: 'Reports', exact: true }).click();
  await expect(page).toHaveURL('/dashboard/reports');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await trigger.click();
  await expect(page.getByRole('link', { name: 'Reports', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await page.getByRole('button', { name: 'Close navigation' }).click();
  await page.setViewportSize({ width: 1448, height: 1086 });
  await expect(sidebar(page)).toHaveCSS('width', '72px');
});

test('keeps auxiliary routes as neutral placeholders and supports short screens without page overflow', async ({
  page,
  baseURL,
}) => {
  await workspace(page, baseURL!);
  await page.goto('/dashboard');
  for (const label of [
    'AI Agents',
    'Assessments',
    'Findings',
    'Labs',
    'Reports',
    'Settings',
  ]) {
    await page
      .getByRole('navigation')
      .getByRole('link', { name: new RegExp(`^${label}`) })
      .click();
    await expect(page.getByRole('heading', { name: label, exact: true })).toBeVisible();
    await expect(page.getByRole('main').locator('table, canvas, form')).toHaveCount(0);
  }
  for (const viewport of [
    { width: 320, height: 600 },
    { width: 390, height: 844 },
    { width: 768, height: 700 },
    { width: 1280, height: 600 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    const sizes = await page.evaluate(() => ({
      viewport: innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    expect(sizes.scroll).toBeLessThanOrEqual(sizes.viewport);
  }
});

test('respects reduced motion and has visible keyboard focus', async ({ page, baseURL }) => {
  await workspace(page, baseURL!);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/dashboard');
  const collapse = page.getByRole('button', { name: 'Collapse sidebar' });
  await collapse.focus();
  await page.keyboard.press('Enter');
  await expect(sidebar(page)).toHaveCSS('width', '72px');
  expect(await sidebar(page).evaluate((node) => getComputedStyle(node).transitionDuration)).toBe(
    '0s',
  );
  await page.getByRole('link', { name: 'REDOVA dashboard' }).focus();
  await page.keyboard.press('Tab');
  const link = page.getByRole('link', { name: 'Dashboard', exact: true });
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
});
