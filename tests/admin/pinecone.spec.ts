import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Admin - Pinecone Index Management', () => {
  const adminAccount = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(adminAccount.email, adminAccount.password, adminAccount.expectedPath);
    });
  });

  test('View and Manage AI Vector Database Indices', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the Admin can monitor and manage the Pinecone vector database.
     * 
     * SCENARIO:
     * - Log in as Admin
     * - Navigate to System -> Pinecone
     * - Verify index statistics (coach-index, question-index)
     * - Verify presence of Upsert / Clear controls
     */

    await test.step('Navigate to Pinecone settings', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-pinecone', async () => {
        // Expand System menu if needed
        const systemMenu = page.getByRole('button', { name: /System/i });
        if (await systemMenu.isVisible() && await systemMenu.getAttribute('aria-expanded') === 'false') {
          await systemMenu.click();
        }
        await page.getByRole('menuitem', { name: /Pinecone/i }).click();
        
        await expect(page.getByRole('heading', { name: /Pinecone/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'pinecone-page');
      });
    });

    await test.step('Verify Index Statistics and Controls', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-pinecone-controls', async () => {
        // Verify stats like index names are visible
        await expect(page.getByText(/coach-index|question-index/i).first()).toBeVisible();
        
        // Verify control buttons
        await expect(page.getByRole('button', { name: /Upsert|Sync/i }).first()).toBeVisible();
        await expect(page.getByRole('button', { name: /Clear|Delete/i }).first()).toBeVisible();
      });
    });
  });
});
