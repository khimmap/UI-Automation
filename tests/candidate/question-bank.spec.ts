import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Candidate - Question Bank Interaction', () => {
  const candidateAccount = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-candidate', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(candidateAccount.email, candidateAccount.password, candidateAccount.expectedPath);
    });
  });

  test('Filter and Save an Interview Question', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a candidate can browse the question bank, filter, and save a question.
     * 
     * SCENARIO:
     * - Log in as a Candidate
     * - Navigate to Question Bank
     * - Filter for "Frontend Developer" and "React"
     * - Click "Save" on the first question
     * - Verify it appears in Saved Questions under Profile
     */

    await test.step('Navigate to Question Bank', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-question-bank', async () => {
        // Navigate via Navbar -> Practice
        await page.getByRole('button', { name: /Practice/i }).click();
        await page.getByRole('menuitem', { name: /All Questions/i }).click();
        
        // Wait for question bank to load
        await expect(page.getByRole('heading', { name: /Question Bank/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'question-bank-page');
      });
    });

    await test.step('Apply filters', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'apply-filters', async () => {
        // Filter by Role
        await page.getByRole('combobox', { name: /Role/i }).click();
        await page.getByRole('option', { name: /Frontend Developer/i }).click();

        // Filter by Category
        await page.getByRole('combobox', { name: /Category/i }).click();
        await page.getByRole('option', { name: /React/i }).click();

        // Wait for results to update
        await page.waitForTimeout(1000); 
      });
    });

    await test.step('Save a question', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'save-question', async () => {
        // Click the bookmark/save icon on the first question card
        const firstQuestionSaveBtn = page.locator('.question-card button[aria-label="Save"], [data-testid="BookmarkBorderIcon"]').first();
        if (await firstQuestionSaveBtn.isVisible()) {
            await firstQuestionSaveBtn.click();
        } else {
            // Fallback for button containing "Save"
            await page.getByRole('button', { name: /Save/i }).first().click();
        }
        await attachStepScreenshot(page, testInfo, 'question-saved');
      });
    });

    await test.step('Verify saved question in Profile', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-saved-question', async () => {
        // Click avatar and go to My Profile
        await page.locator('button[aria-haspopup="menu"] img, [aria-label="Account settings"]').first().click();
        await page.getByRole('menuitem', { name: /My Profile/i }).click();

        // Click Saved Questions tab
        await page.getByRole('tab', { name: /Saved Questions/i }).click();

        // Verify that there is at least one saved question
        await expect(page.locator('.question-card, [data-testid="saved-question"]')).toHaveCount(1);
        await attachStepScreenshot(page, testInfo, 'profile-saved-questions');
      });
    });
  });
});
