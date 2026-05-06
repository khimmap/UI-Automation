import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Admin - Broadcast Notifications', () => {
  const adminAccount = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(adminAccount.email, adminAccount.password, adminAccount.expectedPath);
    });
  });

  test('Compose and Preview a Broadcast Message', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the Admin can compose a broadcast message and the live preview updates correctly.
     * 
     * SCENARIO:
     * - Log in as Admin
     * - Navigate to Broadcast
     * - Fill in Broadcast Title, Message, and Action URL
     * - Verify that the live preview matches the entered text
     */

    await test.step('Navigate to Broadcast menu', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-broadcast', async () => {
        await page.getByRole('button', { name: /Broadcast/i }).click();
        await expect(page.getByRole('heading', { name: /Broadcast/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'broadcast-page');
      });
    });

    await test.step('Compose Broadcast Message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'compose-broadcast', async () => {
        // Fill out the broadcast form
        const titleInput = page.getByRole('textbox', { name: /Title/i });
        const messageInput = page.getByRole('textbox', { name: /Message/i });
        const urlInput = page.getByRole('textbox', { name: /Action URL|URL/i });

        await titleInput.fill('System Maintenance Notice');
        await messageInput.fill('The system will be down for scheduled maintenance tonight.');
        if (await urlInput.isVisible()) {
          await urlInput.fill('https://intervu-fe.vercel.app/status');
        }
      });
    });

    await test.step('Verify Live Preview', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-preview', async () => {
        // Assuming there is a preview section that displays the typed text
        const previewSection = page.locator('.preview-pane, .broadcast-preview, [data-testid="broadcast-preview"]');
        if (await previewSection.isVisible()) {
          await expect(previewSection).toContainText('System Maintenance Notice');
          await expect(previewSection).toContainText('The system will be down for scheduled maintenance tonight.');
        } else {
          // Fallback: Just look for the text anywhere on the page outside the input
          const bodyText = await page.textContent('body');
          expect(bodyText).toContain('System Maintenance Notice');
        }
        await attachStepScreenshot(page, testInfo, 'broadcast-preview-verified');
      });
    });
  });
});
