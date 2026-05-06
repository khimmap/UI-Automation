import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import type { InterviewTypeData } from '../pages/AdminInterviewTypePage';
import { NEW_INTERVIEW_TYPE_DATA } from '../data/admin-interview-type.data';


test.describe('Admin - Interview Types', () => {
  const admin = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(admin.email, admin.password, admin.expectedPath);
    });
  });

  // ─── TC01: Create a New Interview Type Successfully ────────────────────────
  test('TC01 - should create a new interview type successfully', async ({ page, adminInterviewTypePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that an admin can create a new interview type with all required fields.
     *
     * SCENARIO:
     * - Log in as admin.
     * - Navigate to Interview Types section.
     * - Click "Create" button.
     * - Fill in:
     *   - Name: "Theory Focus Interview"
     *   - Description: "Theory focus"
     *   - Suggested Duration: "60 minutes"
     *   - Min Price: 50000
     *   - Max Price: 100000
     *   - Category / Type: "Is candidate know all?"
     *   - Guiding question: "Yes"
     * - Click "Create interview type".
     *
     * EXPECTED OUTCOME:
     * - The newly created interview type "Theory Focus Interview" appears on the page.
     */
    const interviewTypeData = NEW_INTERVIEW_TYPE_DATA;

    await test.step('Navigate to Interview Types', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-interview-types', async () => {
        await adminInterviewTypePage.goToInterviewTypes();
        await attachStepScreenshot(page, testInfo, 'interview-types-page');
      });
    });

    await test.step('Open Create form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-create-form', async () => {
        await adminInterviewTypePage.openCreateForm();
        await attachStepScreenshot(page, testInfo, 'create-form-opened');
      });
    });

    await test.step('Fill in interview type name', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-name', async () => {
        await adminInterviewTypePage.fillInput(
          adminInterviewTypePage.nameInput,
          interviewTypeData.name,
        );
      });
    });

    await test.step('Fill in description', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-description', async () => {
        await adminInterviewTypePage.fillInput(
          adminInterviewTypePage.descriptionInput,
          interviewTypeData.description,
        );
      });
    });

    await test.step('Select suggested duration', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-duration', async () => {
        await adminInterviewTypePage.clickElement(adminInterviewTypePage.suggestedDurationCombobox);
        const option = page.getByRole('option', { name: interviewTypeData.suggestedDuration });
        await adminInterviewTypePage.clickElement(option);
      });
    });

    await test.step('Fill in price range', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-price-range', async () => {
        await adminInterviewTypePage.fillInput(adminInterviewTypePage.minPriceInput, interviewTypeData.minPrice);
        await adminInterviewTypePage.minPriceInput.press('Tab');
        await adminInterviewTypePage.fillInput(adminInterviewTypePage.maxPriceInput, interviewTypeData.maxPrice);
      });
    });

    await test.step('Fill in category and guiding question', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-category-question', async () => {
        await adminInterviewTypePage.fillInput(adminInterviewTypePage.categoryInput, interviewTypeData.category);
        await adminInterviewTypePage.fillInput(adminInterviewTypePage.guidingQuestionInput, interviewTypeData.guidingQuestion);
        await attachStepScreenshot(page, testInfo, 'form-filled');
      });
    });

    await test.step('Submit the form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-create', async () => {
        await adminInterviewTypePage.submitCreateForm();
      });
    });

    await test.step('Verify new interview type appears on page', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-created', async () => {
        // Assert the label with the new interview type name is visible
        await adminInterviewTypePage.expectInterviewTypeVisible(interviewTypeData.name);
        await attachStepScreenshot(page, testInfo, 'interview-type-created');
      });
    });
  });
});
