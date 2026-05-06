import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';
import type { TimeSlot } from '../pages/CoachSchedulePage';
import { SLOT_DATA, OVERLAPPING_SLOT_DATA, PAST_SLOT_DATA } from '../data/coach-schedule.data';

test.describe('Coach - Manage Schedule', () => {
  const bobCoach = VALID_CREDENTIALS.find(
    u => u.role === 'coach' && u.email === 'bob@example.com',
  )!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-bob-coach', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(bobCoach.email, bobCoach.password, bobCoach.expectedPath);
    });
  });

  // ─── TC01: Add Availability Slot Successfully ──────────────────────────────
  test('TC01 - should add an availability slot successfully', async ({ page, coachSchedulePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a coach can create a new availability slot.
     *
     * SCENARIO:
     * - Log in as coach (bob@example.com).
     * - Click "Manage Schedule".
     * - Click "Add Slot".
     * - Set start time: 09:20
     * - Set end time: 10:23
     * - Set date: 2026-05-30
     * - Click "Create".
     *
     * EXPECTED OUTCOME:
     * - Toast "Availability created" appears.
     */
    const slot = SLOT_DATA;

    await test.step('Navigate to Manage Schedule', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-manage-schedule', async () => {
        await coachSchedulePage.goToManageSchedule();
        await attachStepScreenshot(page, testInfo, 'manage-schedule-page');
      });
    });

    await test.step('Open Add Slot dialog', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-slot', async () => {
        await coachSchedulePage.openAddSlotDialog();
        await attachStepScreenshot(page, testInfo, 'add-slot-dialog');
      });
    });

    await test.step('Select start time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-start-time', async () => {
        await coachSchedulePage.selectStartTime(slot.startHour, slot.startMinute);
      });
    });

    await test.step('Select end time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-end-time', async () => {
        await coachSchedulePage.selectEndTime(slot.endHour, slot.endMinute);
      });
    });

    await test.step('Fill in date', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-date', async () => {
        await coachSchedulePage.fillDate(slot.date);
      });
    });

    await test.step('Submit the slot', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-slot', async () => {
        await coachSchedulePage.submitCreateSlot();
      });
    });

    await test.step('Verify availability created', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-created', async () => {
        await coachSchedulePage.expectSlotCreatedSuccess();
        await attachStepScreenshot(page, testInfo, 'slot-created-success');
      });
    });
  });

  // ─── TC02: Add Overlapping Slot Shows Error ────────────────────────────────
  test('TC02 - should show error when adding an overlapping time slot', async ({ page, coachSchedulePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the system prevents adding a time slot that overlaps an existing one.
     *
     * SCENARIO:
     * - Log in as coach (bob@example.com).
     * - Click "Manage Schedule" → "Add Slot".
     * - Add a slot that already exists / overlaps an existing slot.
     *   (Same date and overlapping time range as an existing slot)
     *
     * EXPECTED OUTCOME:
     * - Error toast "This time range overlaps an" appears.
     * - No duplicate slot is created.
     */
    const overlappingSlot = OVERLAPPING_SLOT_DATA;

    await test.step('Navigate to Manage Schedule', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-manage-schedule', async () => {
        await coachSchedulePage.goToManageSchedule();
        await attachStepScreenshot(page, testInfo, 'manage-schedule-page');
      });
    });

    await test.step('Open Add Slot dialog', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-slot', async () => {
        await coachSchedulePage.openAddSlotDialog();
      });
    });

    await test.step('Select overlapping start time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-start-time', async () => {
        await coachSchedulePage.selectStartTime(overlappingSlot.startHour, overlappingSlot.startMinute);
      });
    });

    await test.step('Select overlapping end time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-end-time', async () => {
        await coachSchedulePage.selectEndTime(overlappingSlot.endHour, overlappingSlot.endMinute);
      });
    });

    await test.step('Fill in same date', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-date', async () => {
        await coachSchedulePage.fillDate(overlappingSlot.date);
      });
    });

    await test.step('Submit the overlapping slot', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-slot', async () => {
        await coachSchedulePage.submitCreateSlot();
      });
    });

    await test.step('Verify overlap error message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-overlap-error', async () => {
        await coachSchedulePage.expectOverlapError();
        await attachStepScreenshot(page, testInfo, 'overlap-error-toast');
      });
    });
  });

  // ─── TC03: Add Slot With Past Date Shows Error ─────────────────────────────
  test('TC03 - should show error when adding a slot with a past date', async ({ page, coachSchedulePage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify the system rejects availability slots set in the past.
     *
     * SCENARIO:
     * - Log in as coach (bob@example.com).
     * - Click "Manage Schedule" → "Add Slot".
     * - Set a date far in the past (2020-01-01).
     * - Set any valid time range.
     * - Click "Create".
     *
     * EXPECTED OUTCOME:
     * - Error toast "Cannot create availability in" appears.
     * - No past-date slot is created.
     */
    const pastSlot = PAST_SLOT_DATA;

    await test.step('Navigate to Manage Schedule', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'navigate-manage-schedule', async () => {
        await coachSchedulePage.goToManageSchedule();
        await attachStepScreenshot(page, testInfo, 'manage-schedule-page');
      });
    });

    await test.step('Open Add Slot dialog', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'open-add-slot', async () => {
        await coachSchedulePage.openAddSlotDialog();
      });
    });

    await test.step('Select start time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-start-time', async () => {
        await coachSchedulePage.selectStartTime(pastSlot.startHour, pastSlot.startMinute);
      });
    });

    await test.step('Select end time', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'select-end-time', async () => {
        await coachSchedulePage.selectEndTime(pastSlot.endHour, pastSlot.endMinute);
      });
    });

    await test.step('Fill in a past date', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-past-date', async () => {
        await coachSchedulePage.fillDate(pastSlot.date);
        await attachStepScreenshot(page, testInfo, 'past-date-filled');
      });
    });

    await test.step('Submit the slot', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-slot', async () => {
        await coachSchedulePage.submitCreateSlot();
      });
    });

    await test.step('Verify past date error message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-past-date-error', async () => {
        await coachSchedulePage.expectPastDateError();
        await attachStepScreenshot(page, testInfo, 'past-date-error-toast');
      });
    });
  });
});
