import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Coach - Wallet and Withdrawal', () => {
  const coachAccount = VALID_CREDENTIALS.find(u => u.role === 'coach')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-coach', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(coachAccount.email, coachAccount.password, coachAccount.expectedPath);
    });
  });

  test('Request Earnings Withdrawal', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a coach can view wallet balance and request withdrawal.
     * 
     * SCENARIO:
     * - Log in as a Coach
     * - Navigate to Operations -> Wallet
     * - Click Request Withdrawal
     * - Submit a withdrawal amount
     * - Verify withdrawal is pending in history
     */

    await test.step('Navigate to Wallet', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-wallet', async () => {
        // Navigate via Navbar -> Operations -> Wallet
        await page.getByRole('button', { name: /Operations/i }).click();
        await page.getByRole('menuitem', { name: /Wallet/i }).click();
        
        // Wait for Wallet dashboard to load
        await expect(page.getByRole('heading', { name: /Wallet|Balance/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'wallet-page');
      });
    });

    await test.step('Request Withdrawal', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'request-withdrawal', async () => {
        const withdrawBtn = page.getByRole('button', { name: /Withdraw|Request Withdrawal/i });
        await withdrawBtn.click();

        // Handle modal if it appears
        const amountInput = page.getByRole('textbox', { name: /Amount/i });
        if (await amountInput.isVisible()) {
            await amountInput.fill('50'); // Sample amount
            await page.getByRole('button', { name: /Submit|Confirm/i }).click();
        }
      });
    });

    await test.step('Verify Withdrawal History', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-withdrawal-history', async () => {
        // Check if there is a pending status or a row in a table
        const pendingStatus = page.getByText(/Pending|Processing/i).first();
        await expect(pendingStatus).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'withdrawal-pending');
      });
    });
  });
});
