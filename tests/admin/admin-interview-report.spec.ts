import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { RESOLUTION_TYPES } from '../data/admin-report.data';

test.describe('Admin - Interview Reports', () => {
  const admin = VALID_CREDENTIALS.find(u => u.role === 'admin')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-admin', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(admin.email, admin.password, admin.expectedPath);
    });
  });

  // ─── TC01: Resolve Report with "Dismiss" Resolution ───────────────────────
  test('TC01 - should resolve a report with Dismiss resolution successfully', async ({ page, adminReportPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that an admin can resolve an interview report using Dismiss.
     *
     * SCENARIO:
     * - Log in as admin.
     * - Navigate to Interview Reports.
     * - Click the action button on the first report row.
     * - Open the Resolution Detail section.
     * - Select resolution type: "Dismiss".
     * - Click "Execute Resolution".
     * - Confirm in the confirmation dialog.
     *
     * EXPECTED OUTCOME:
     * - Toast "Report resolved successfully" appears.
     */

    await test.step('Navigate to Interview Reports', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-reports', async () => {
        await adminReportPage.goToInterviewReports();
        await attachStepScreenshot(page, testInfo, 'interview-reports-page');
      });
    });

    await test.step('Open action menu on first report', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-action-menu', async () => {
        await adminReportPage.openFirstPendingReportActionMenu();
        await attachStepScreenshot(page, testInfo, 'action-menu-opened');
      });
    });

    await test.step('Open Resolution Detail section', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-resolution-detail', async () => {
        await adminReportPage.openResolutionDetail();
        await attachStepScreenshot(page, testInfo, 'resolution-detail-opened');
      });
    });

    await test.step('Select resolution type: Dismiss', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-dismiss', async () => {
        await adminReportPage.selectResolutionType(RESOLUTION_TYPES.dismiss);
      });
    });

    await test.step('Click Execute Resolution', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'execute-resolution', async () => {
        await adminReportPage.clickExecuteResolution();
        await attachStepScreenshot(page, testInfo, 'confirm-dialog');
      });
    });

    await test.step('Confirm and execute', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'confirm-execute', async () => {
        await adminReportPage.confirmExecution();
      });
    });

    await test.step('Verify report resolved successfully', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-resolved', async () => {
        await adminReportPage.expectResolvedSuccessfully();
        await attachStepScreenshot(page, testInfo, 'report-resolved-success');
      });
    });
  });

  // ─── TC02: Resolve Report with "Refund" Resolution ────────────────────────
  test('TC02 - should resolve a report with Refund resolution successfully', async ({ page, adminReportPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that an admin can resolve an interview report using Refund.
     *
     * SCENARIO:
     * - Same flow as TC01 but with resolution type: "Refund".
     *
     * EXPECTED OUTCOME:
     * - Toast "Report resolved successfully" appears.
     */

    await test.step('Navigate to Interview Reports', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-reports', async () => {
        await adminReportPage.goToInterviewReports();
        await attachStepScreenshot(page, testInfo, 'interview-reports-page');
      });
    });

    await test.step('Open action menu on first report', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-action-menu', async () => {
        await adminReportPage.openFirstPendingReportActionMenu();
      });
    });

    await test.step('Open Resolution Detail section', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-resolution-detail', async () => {
        await adminReportPage.openResolutionDetail();
      });
    });

    await test.step('Select resolution type: Refund', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-refund', async () => {
        await adminReportPage.selectResolutionType(RESOLUTION_TYPES.refund);
      });
    });

    await test.step('Click Execute Resolution', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'execute-resolution', async () => {
        await adminReportPage.clickExecuteResolution();
        await attachStepScreenshot(page, testInfo, 'confirm-dialog');
      });
    });

    await test.step('Confirm and execute', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'confirm-execute', async () => {
        await adminReportPage.confirmExecution();
      });
    });

    await test.step('Verify report resolved successfully', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-resolved', async () => {
        await adminReportPage.expectResolvedSuccessfully();
        await attachStepScreenshot(page, testInfo, 'report-refunded-success');
      });
    });
  });
});
