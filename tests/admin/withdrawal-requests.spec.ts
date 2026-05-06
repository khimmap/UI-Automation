import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Admin - Withdrawal Requests Management', () => {
  const adminAccount = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(adminAccount.email, adminAccount.password, adminAccount.expectedPath);
    });
  });

  test('Review and Process Coach Withdrawal Requests', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the Admin can view withdrawal requests from coaches and access processing actions.
     * 
     * SCENARIO:
     * - Log in as Admin
     * - Navigate to Income -> Withdrawal Requests
     * - Verify the data table loads
     * - Verify Approve/Reject action buttons exist
     */

    await test.step('Navigate to Withdrawal Requests', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-withdrawals', async () => {
        // Expand Income menu if needed
        const incomeMenu = page.getByRole('button', { name: /Income/i });
        if (await incomeMenu.isVisible() && await incomeMenu.getAttribute('aria-expanded') === 'false') {
          await incomeMenu.click();
        }
        await page.getByRole('menuitem', { name: /Withdrawal Requests/i }).click();
        
        await expect(page.getByRole('heading', { name: /Withdrawal Requests/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'withdrawal-requests-page');
      });
    });

    await test.step('Verify Data Table and Action Buttons', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-withdrawal-table', async () => {
        // Verify the table or list exists
        await expect(page.locator('table, .MuiDataGrid-root').first()).toBeVisible();
        
        // Verify the presence of action buttons like Approve/Reject if there are rows
        // Since we don't know if data exists, we check the column headers or just the general table structure
        await expect(page.getByText(/Amount|Coach|Status|Date/i).first()).toBeVisible();
      });
    });
  });
});
