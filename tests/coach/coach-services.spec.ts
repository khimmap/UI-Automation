import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { expect } from '@playwright/test';
import { NEW_SERVICE_DATA, DUPLICATE_SERVICE_DATA } from '../data/coach-services.data';

test.describe('Coach - Manage Services', () => {
  // Use the sarah.lee coach account
  const sarahCoach = VALID_CREDENTIALS.find(
    u => u.role === 'coach' && u.email === 'sarah.lee@example.com',
  )!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-sarah-coach', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(sarahCoach.email, sarahCoach.password, sarahCoach.expectedPath);
    });
  });

  // ─── TC01: Add a New Service Successfully ─────────────────────────────────
  test('TC01 - should add a new coach service successfully', async ({ page, coachDashboardPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a coach can create a new interview service.
     *
     * SCENARIO:
     * - Log in as coach (sarah.lee@example.com).
     * - Open Operations > My Services.
     * - Click "Add Service".
     * - Select interview type: "Technical Interview (Coding)".
     * - Fill in price: 200000.
     * - Submit the form.
     *
     * EXPECTED OUTCOME:
     * - Toast "Coach interview service created successfully" appears.
     */

    await test.step('Navigate to My Services via Operations menu', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-to-my-services', async () => {
        await coachDashboardPage.goToMyServices();
        await attachStepScreenshot(page, testInfo, 'my-services-page');
      });
    });

    await test.step('Open Add Service form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-service-form', async () => {
        await coachDashboardPage.openAddServiceForm();
        await attachStepScreenshot(page, testInfo, 'add-service-form-opened');
      });
    });

    await test.step('Select interview type', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-interview-type', async () => {
        await coachDashboardPage.selectInterviewType(NEW_SERVICE_DATA.interviewType);
      });
    });

    await test.step('Fill in price', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-price', async () => {
        await coachDashboardPage.fillPrice(NEW_SERVICE_DATA.price);
      });
    });

    await test.step('Submit the form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-add-service', async () => {
        await coachDashboardPage.submitAddService();
      });
    });

    await test.step('Verify success message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-service-created', async () => {
        await coachDashboardPage.expectServiceCreatedSuccess();
        await attachStepScreenshot(page, testInfo, 'service-created-success');
      });
    });
  });

  // ─── TC02: My Services Page Is Accessible ─────────────────────────────────
  test('TC02 - My Services page should be accessible via Operations menu', async ({ page, coachDashboardPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the My Services page loads correctly for a coach.
     *
     * EXPECTED OUTCOME:
     * - Operations dropdown opens.
     * - My Services link is visible and navigates to the services page.
     * - "Add Service" button is present on the page.
     */

    await test.step('Open Operations menu', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-operations', async () => {
        await coachDashboardPage.openOperationsMenu();
        await expect(coachDashboardPage.myServicesLink).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'operations-menu-open');
      });
    });

    await test.step('Navigate to My Services', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-my-services', async () => {
        await coachDashboardPage.goToMyServices();
        await expect(coachDashboardPage.addServiceButton).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'my-services-loaded');
      });
    });
  });

  // ─── TC03: Add Service Form Shows Interview Type Dropdown ─────────────────
  test('TC03 - Add Service form should display Interview Type dropdown', async ({ page, coachDashboardPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the Add Service form renders correctly.
     *
     * EXPECTED OUTCOME:
     * - Interview Type combobox is visible.
     * - Your Price input is visible.
     * - "Add service" submit button is visible.
     */

    await test.step('Navigate to My Services', async () => {
      await coachDashboardPage.goToMyServices();
    });

    await test.step('Open Add Service form', async () => {
      await coachDashboardPage.openAddServiceForm();
    });

    await test.step('Verify form fields are displayed', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-form-fields', async () => {
        await expect(coachDashboardPage.interviewTypeCombobox).toBeVisible();
        await expect(coachDashboardPage.priceInput).toBeVisible();
        await expect(coachDashboardPage.addServiceSubmitButton).toBeVisible();
        await attachStepScreenshot(page, testInfo, 'add-service-form-fields');
      });
    });
  });

  // ─── TC04: Add Duplicate Service Shows Error ───────────────────────────────
  test('TC04 - should show error when adding an already existing service', async ({ page, coachDashboardPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the system prevents a coach from adding a duplicate service.
     *
     * SCENARIO:
     * - Log in as coach (sarah.lee@example.com) who already has "Technical Interview (Coding)".
     * - Open Operations > My Services.
     * - Click "Add Service".
     * - Select the same interview type: "Technical Interview (Coding)".
     * - Fill in a price and submit.
     *
     * EXPECTED OUTCOME:
     * - Error toast "Coach already offers this" is displayed.
     * - No duplicate service is created.
     */

    await test.step('Navigate to My Services', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-to-my-services', async () => {
        await coachDashboardPage.goToMyServices();
        await attachStepScreenshot(page, testInfo, 'my-services-page');
      });
    });

    await test.step('Open Add Service form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-service-form', async () => {
        await coachDashboardPage.openAddServiceForm();
      });
    });

    await test.step('Select an already existing interview type', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-duplicate-type', async () => {
        // This type is already added by sarah.lee coach
        await coachDashboardPage.selectInterviewType(DUPLICATE_SERVICE_DATA.interviewType);
      });
    });

    await test.step('Fill in price and submit', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-and-submit', async () => {
        await coachDashboardPage.fillPrice(DUPLICATE_SERVICE_DATA.price);
        await coachDashboardPage.submitAddService();
      });
    });

    await test.step('Verify duplicate service error message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-duplicate-error', async () => {
        await coachDashboardPage.expectDuplicateServiceError();
        await attachStepScreenshot(page, testInfo, 'duplicate-service-error');
      });
    });
  });
});
