import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Candidate - Personalized Roadmap Navigation', () => {
  const candidateAccount = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-candidate', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(candidateAccount.email, candidateAccount.password, candidateAccount.expectedPath);
    });
  });

  test('View Skill Details in Personalized Roadmap', async ({ page }, testInfo) => {
    /**
     * TEST OBJECTIVE: Ensure the candidate can navigate their learning roadmap and view specific skill requirements.
     * 
     * SCENARIO:
     * - Log in as a Candidate
     * - Navigate to My Journey -> My Roadmap
     * - Click on a skill node
     * - Verify the sidebar opens with details
     */

    await test.step('Navigate to My Roadmap', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-roadmap', async () => {
        // Navigate via Navbar -> My Journey -> My Roadmap
        await page.getByRole('button', { name: /My Journey/i }).click();
        await page.getByRole('menuitem', { name: /My Roadmap/i }).click();
        
        // Wait for roadmap to load
        await expect(page.getByRole('heading', { name: /My Roadmap/i })).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'roadmap-page');
      });
    });

    await test.step('View Skill Details', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'view-skill-details', async () => {
        // Click on a node in the roadmap (assuming nodes are buttons or have specific class/roles)
        // Here we just grab the first clickable node that has text "JavaScript" or similar, or just the first node.
        const firstSkillNode = page.locator('.roadmap-node, [data-testid^="roadmap-node-"]').first();
        
        // Fallback: click anything that looks like a skill pill
        if (await firstSkillNode.isVisible()) {
            await firstSkillNode.click();
        } else {
            await page.locator('button').filter({ hasText: /HTML|CSS|JavaScript|React|Vue|Angular|Node/ }).first().click();
        }

        // Verify sidebar/modal opens with details
        const detailsSidebar = page.locator('aside, [role="dialog"], .drawer').filter({ hasText: /Skill Details/i });
        await expect(detailsSidebar.or(page.getByText('Suggested Coaches'))).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'skill-details-sidebar');
      });
    });
  });
});
