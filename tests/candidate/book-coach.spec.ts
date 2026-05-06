import { expect } from '../fixtures/test';
import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import { BOOKING_DATA } from '../data/book-coach.data';

test.describe('Book a Coach', () => {
  const candidate = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-candidate', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(candidate.email, candidate.password, candidate.expectedPath);
    });
  });

  // ─── TC01: Happy Path ─────────────────────────────────────────────────────
  test('TC01 - should book a coach successfully', async ({ page, homePage, coachProfilePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a candidate can successfully book a session with a coach.
     *
     * SCENARIO:
     * - Log in as a candidate.
     * - Navigate to the coaches list.
     * - Select coach "Bob Charlton" and open the booking dialog.
     * - Select a service, available date, and first available time slot.
     * - Confirm the booking.
     *
     * EXPECTED OUTCOME:
     * - Success message "Interview booked successfully!" is displayed.
     */

    await test.step('Navigate to Coaches List from Dashboard', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-to-coaches', async () => {
        await homePage.navigateToCoachesList();
      });
    });

    await test.step('Select a coach', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-coach', async () => {
        await homePage.bookCoach(BOOKING_DATA.coachName);
      });
    });

    await test.step('Open booking dialog and select service', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-dialog-select-service', async () => {
        await coachProfilePage.clickBookAvailableSlot();
        await coachProfilePage.selectService(BOOKING_DATA.serviceName);
      });
    });

    await test.step('Select nearest available date', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-date', async () => {
        await coachProfilePage.selectNearestAvailableDate(3);
      });
    });

    await test.step('Select first available time slot', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-time-slot', async () => {
        await coachProfilePage.selectFirstAvailableTimeSlot();
      });
    });

    await test.step('Confirm booking', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'confirm-booking', async () => {
        await coachProfilePage.confirmBooking();
      });
    });

    await test.step('Verify booking success', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-success', async () => {
        await coachProfilePage.expectBookingSuccess();
        await attachStepScreenshot(page, testInfo, 'booking-confirmation');
      });
    });
  });

  // ─── TC02: Booking Dialog Opens Correctly ─────────────────────────────────
  test('TC02 - booking dialog should display service selection step', async ({ page, homePage, coachProfilePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the booking dialog opens and shows the correct first step.
     *
     * EXPECTED OUTCOME:
     * - Dialog is visible.
     * - "Select a Service" heading is displayed.
     * - "Next Step" button is present but initially disabled.
     */

    await test.step('Navigate to coaches list', async () => {
      await homePage.navigateToCoachesList();
    });

    await test.step('Select a coach', async () => {
      await homePage.bookCoach(BOOKING_DATA.coachName);
    });

    await test.step('Open booking dialog', async () => {
      await coachProfilePage.clickBookAvailableSlot();
    });

    await test.step('Verify dialog shows service selection', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-service-step', async () => {
        const dialog = coachProfilePage.bookingDialog;

        // Dialog must be visible
        await expect(dialog).toBeVisible();

        // Must show service selection header
        await expect(dialog).toContainText('Select a Service');

        // Next Step button must be disabled before selection
        const nextStepButton = dialog.getByRole('button', { name: /next step/i });
        await expect(nextStepButton).toBeDisabled();

        await attachStepScreenshot(page, testInfo, 'service-selection-dialog');
      });
    });
  });

  // ─── TC03: Next Step Enabled Only After Service Selected ──────────────────
  test('TC03 - Next Step button should be enabled only after selecting a service', async ({ page, homePage, coachProfilePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that clicking on a service enables the Next Step button.
     *
     * EXPECTED OUTCOME:
     * - Before selection: Next Step button is disabled.
     * - After selection: Next Step button becomes enabled.
     */

    await test.step('Navigate and open booking dialog', async () => {
      await homePage.navigateToCoachesList();
      await homePage.bookCoach(BOOKING_DATA.coachName);
      await coachProfilePage.clickBookAvailableSlot();
    });

    await test.step('Verify Next Step is disabled before selection', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-disabled-before', async () => {
        const nextStepButton = coachProfilePage.bookingDialog.getByRole('button', { name: /next step/i });
        await expect(nextStepButton).toBeDisabled();
      });
    });

    await test.step('Select a service', async () => {
      const serviceTitle = coachProfilePage.bookingDialog
        .locator('p, h1, h2, h3, h4, h5, h6, span, div')
        .filter({ hasText: new RegExp(`^${BOOKING_DATA.serviceName}$`, 'i') })
        .first();
      await serviceTitle.waitFor({ state: 'visible' });
      await serviceTitle.click();
    });

    await test.step('Verify Next Step becomes enabled after selection', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-enabled-after', async () => {
        const nextStepButton = coachProfilePage.bookingDialog.getByRole('button', { name: /next step/i });
        await expect(nextStepButton).toBeEnabled();
        await attachStepScreenshot(page, testInfo, 'next-step-enabled');
      });
    });
  });

  // ─── TC04: Calendar Appears After Service Selection ───────────────────────
  test('TC04 - calendar should appear after proceeding from service step', async ({ page, homePage, coachProfilePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the calendar is displayed correctly after selecting a service and clicking Next Step.
     *
     * EXPECTED OUTCOME:
     * - "Select a Date & Time" heading is shown.
     * - Calendar with a month label (e.g. "May 2026") is visible.
     */

    await test.step('Navigate and open booking dialog', async () => {
      await homePage.navigateToCoachesList();
      await homePage.bookCoach(BOOKING_DATA.coachName);
      await coachProfilePage.clickBookAvailableSlot();
      await coachProfilePage.selectService(BOOKING_DATA.serviceName);
    });

    await test.step('Verify calendar is displayed', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-calendar', async () => {
        const dialog = coachProfilePage.bookingDialog;

        // Must show Date & Time heading
        await expect(dialog).toContainText('Select a Date & Time');

        // Month label must be visible (e.g. "May 2026")
        const monthLabel = dialog
          .locator('p, div, span')
          .filter({ hasText: /^[A-Za-z]+\s+\d{4}$/ })
          .first();
        await expect(monthLabel).toBeVisible();

        await attachStepScreenshot(page, testInfo, 'calendar-displayed');
      });
    });
  });

  // ─── TC05: Closing the Dialog ─────────────────────────────────────────────
  test('TC05 - booking dialog should be dismissible', async ({ page, homePage, coachProfilePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the booking dialog can be closed without completing the booking.
     *
     * EXPECTED OUTCOME:
     * - After closing, the dialog is no longer visible.
     * - User remains on the coach profile page.
     */

    await test.step('Navigate and open booking dialog', async () => {
      await homePage.navigateToCoachesList();
      await homePage.bookCoach(BOOKING_DATA.coachName);
      await coachProfilePage.clickBookAvailableSlot();
    });

    await test.step('Verify dialog is open', async () => {
      await expect(coachProfilePage.bookingDialog).toBeVisible();
    });

    await test.step('Close the dialog', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'close-dialog', async () => {
        // Press Escape to close dialog
        await page.keyboard.press('Escape');
      });
    });

    await test.step('Verify dialog is closed', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-dialog-closed', async () => {
        await expect(coachProfilePage.bookingDialog).not.toBeVisible();
        await attachStepScreenshot(page, testInfo, 'dialog-closed');
      });
    });
  });

  
});