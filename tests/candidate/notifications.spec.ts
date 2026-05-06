import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Candidate & Coach - Notification Management', () => {
  const candidateAccount = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-candidate', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(candidateAccount.email, candidateAccount.password, candidateAccount.expectedPath);
    });
  });

  test('Mark Notifications as Read', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the real-time notification system updates correctly.
     * 
     * SCENARIO:
     * - Log in
     * - Open the Bell icon notification popover
     * - Click "Mark all as read"
     * - Verify the unread badge disappears
     */

    const bellIcon = page.locator('[data-testid="NotificationsIcon"], button[aria-label="show new notifications"], button[aria-label="notifications"]');
    const badge = bellIcon.locator('.MuiBadge-badge');

    await test.step('Open Notification Popover', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-notifications', async () => {
        await bellIcon.click();
        await expect(page.getByText(/Notifications|Mark all as read/i).first()).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'notifications-opened');
      });
    });

    await test.step('Mark all as read', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'mark-all-read', async () => {
        const markAllReadBtn = page.getByRole('button', { name: /Mark all as read/i });
        
        if (await markAllReadBtn.isVisible()) {
            await markAllReadBtn.click();
            // Wait for badge to disappear or update
            await page.waitForTimeout(1000);
        } else {
            // Click individual unread items if "Mark all as read" is missing
            const unreadItems = page.locator('.unread-notification');
            const count = await unreadItems.count();
            for (let i = 0; i < count; i++) {
                await unreadItems.nth(i).click();
            }
        }
      });
    });

    await test.step('Verify unread badge disappears', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-badge-gone', async () => {
        // The badge should either be hidden or show 0
        await expect(badge).toBeHidden({ timeout: 5000 }).catch(async () => {
            await expect(badge).toHaveText('0');
        });
        await attachStepScreenshot(page, testInfo, 'notifications-cleared');
      });
    });
  });
});
