import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { NEW_COACH_DATA, COACH_SUCCESS_MESSAGES } from '../data/coach.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';

test.describe('Admin - Coaches', () => {
  const admin = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(admin.email, admin.password, admin.expectedPath);
    });
  });

  // ─── TC01: Create a New Coach Successfully ────────────────────────────────
  test('TC01 - should create a new coach successfully', async ({ page, adminCoachPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that an admin can create a new coach account with all required fields.
     *
     * SCENARIO:
     * - Log in as admin.
     * - Navigate to Coaches section.
     * - Click "Add Coach".
     * - Fill in all coach details (from coach.data.ts).
     * - Click "Create user".
     *
     * EXPECTED OUTCOME:
     * - Toast "Coach created successfully!" is displayed.
     *
     * TEST DATA: tests/data/coach.data.ts → NEW_COACH_DATA
     */

    await test.step('Navigate to Coaches section', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-coaches', async () => {
        await adminCoachPage.goToCoaches();
        await attachStepScreenshot(page, testInfo, 'coaches-page');
      });
    });

    await test.step('Open Add Coach form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-coach-form', async () => {
        await adminCoachPage.openAddCoachForm();
        await attachStepScreenshot(page, testInfo, 'add-coach-form');
      });
    });

    await test.step('Fill in Full Name', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-full-name', async () => {
        await adminCoachPage.fillInput(adminCoachPage.fullNameInput, NEW_COACH_DATA.fullName);
        await adminCoachPage.fullNameInput.press('Tab');
      });
    });

    await test.step('Fill in Email', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-email', async () => {
        await adminCoachPage.fillInput(adminCoachPage.emailInput, NEW_COACH_DATA.email);
        await adminCoachPage.emailInput.press('Tab');
      });
    });

    await test.step('Fill in Password', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-password', async () => {
        await adminCoachPage.fillInput(adminCoachPage.passwordInput, NEW_COACH_DATA.password);
        // Toggle password visibility (mirrors codegen)
        await adminCoachPage.showPasswordToggle.click();
      });
    });

    await test.step('Fill in Profile Picture URL', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-profile-picture', async () => {
        await adminCoachPage.fillInput(adminCoachPage.profilePictureUrlInput, NEW_COACH_DATA.profilePictureUrl);
      });
    });

    await test.step('Fill in Portfolio URL', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-portfolio-url', async () => {
        await adminCoachPage.fillInput(adminCoachPage.portfolioUrlInput, NEW_COACH_DATA.portfolioUrl);
      });
    });

    await test.step('Fill in Experience Years', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-experience', async () => {
        await adminCoachPage.fillInput(adminCoachPage.experienceYearsInput, NEW_COACH_DATA.experienceYears);
      });
    });

    await test.step('Fill in Current Job Title', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-job-title', async () => {
        await adminCoachPage.fillInput(adminCoachPage.currentJobTitleInput, NEW_COACH_DATA.currentJobTitle);
      });
    });

    await test.step('Fill in Bio', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-bio', async () => {
        await adminCoachPage.fillInput(adminCoachPage.bioInput, NEW_COACH_DATA.bio);
        await attachStepScreenshot(page, testInfo, 'form-filled');
      });
    });

    await test.step('Submit the form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-create-coach', async () => {
        await adminCoachPage.submitCreateCoach();
      });
    });

    await test.step('Verify coach created successfully', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-created', async () => {
        await adminCoachPage.expectCoachCreatedSuccess();
        await attachStepScreenshot(page, testInfo, 'coach-created-success');
      });
    });
  });

  // ─── TC02: Coaches Page Loads and Shows Add Coach Button ──────────────────
  test('TC02 - Coaches section should be accessible from admin dashboard', async ({ page, adminCoachPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the admin can navigate to the Coaches section.
     *
     * EXPECTED OUTCOME:
     * - Coaches section loads successfully.
     * - "Add Coach" button is visible.
     */

    await test.step('Navigate to Coaches section', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-coaches', async () => {
        await adminCoachPage.goToCoaches();
      });
    });

    await test.step('Verify Add Coach button is visible', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-add-coach-btn', async () => {
        await expect(adminCoachPage.addCoachButton).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'coaches-section-loaded');
      });
    });
  });
});
