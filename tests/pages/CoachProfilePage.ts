import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CoachProfilePage extends BasePage {
  readonly bookingDialog: Locator;

  constructor(page: Page) {
    super(page);
    this.bookingDialog = page.getByRole('dialog');
  }

  async clickBookAvailableSlot(): Promise<void> {
    await this.clickElement(this.page.getByRole('button', { name: /book available slot/i }));
    await this.expectElementToBeVisible(this.bookingDialog);
  }

  /**
   * Step 1: Select a service and click Next Step.
   * Waits until the calendar section is visible before returning.
   */
  async selectService(serviceName: string): Promise<void> {
    await this.expectElementToContainText(this.bookingDialog, 'Select a Service');

    const nextStepButton = this.bookingDialog.getByRole('button', { name: /next step/i });
    const serviceTitle = this.bookingDialog
      .locator('p, h1, h2, h3, h4, h5, h6, span, div')
      .filter({ hasText: new RegExp(`^${escapeRegExp(serviceName)}$`, 'i') })
      .first();

    await this.expectElementToBeVisible(serviceTitle);
    await this.clickElement(serviceTitle);

    // Wait until service selection enables the Next Step button
    await this.expectElementToBeEnabled(nextStepButton);

    // Click Next Step
    await this.clickElement(nextStepButton);

    // Explicit wait: wait for the Date & Time section to appear
    await this.expectElementToContainText(this.bookingDialog, 'Select a Date & Time');

    // Explicit wait: wait for the month label to appear (calendar is rendered)
    const monthLabel = this.bookingDialog
      .locator('p, div, span')
      .filter({ hasText: /^[A-Za-z]+\s+\d{4}$/ })
      .first();
    await this.expectElementToBeVisible(monthLabel);
  }

  /**
   * Step 2: Select the nearest available date from the calendar.
   * Iterates through each enabled date cell. If a date has no time slots,
   * moves to the next date. If no dates in the month have slots, advances to the next month.
   */
  async selectNearestAvailableDate(maxMonthsToScan = 3): Promise<void> {
    for (let month = 0; month < maxMonthsToScan; month++) {
      // Find all visible buttons inside the dialog that have exact text of a date (1-31)
      const dateButtons = this.bookingDialog.locator('button, [role="gridcell"], td, .MuiPickersDay-root').filter({
        hasText: /^\s*(0?[1-9]|[12][0-9]|3[01])\s*$/
      });

      const count = await dateButtons.count();

      for (let i = 0; i < count; i++) {
        const btn = dateButtons.nth(i);
        
        // Skip disabled buttons safely
        try {
          if (await btn.isDisabled()) continue;
        } catch {}
        if (await btn.getAttribute('aria-disabled') === 'true') continue;
        if (await btn.getAttribute('disabled') !== null) continue;

        if (!(await btn.isVisible())) continue;

        // Ensure exact text
        const text = (await btn.textContent())?.trim();
        if (!text || !/^(0?[1-9]|[12][0-9]|3[01])$/.test(text)) continue;

        await btn.click({ force: true });
        await this.page.waitForTimeout(500);

        // Check if time slots appeared or dropdown became active
        const timeSlot = this.bookingDialog
          .locator('p, button, div, span, li, option')
          .filter({ hasText: /\d{1,2}:\d{2}/ })
          .first();

        // Also check if placeholder disappears
        const placeholder = this.bookingDialog.getByText(/Select a date to see available times/i).first();

        try {
          await Promise.race([
            timeSlot.waitFor({ state: 'visible', timeout: 3000 }),
            placeholder.waitFor({ state: 'hidden', timeout: 3000 })
          ]);
          
          const noTimesMsg = this.bookingDialog.getByText(/no available times|no times/i).first();
          if (await noTimesMsg.isVisible()) {
            continue; // Go to next date
          }
          
          return; // Found a valid date!
        } catch {
        }
      }

      // Move to next month
      const nextMonthBtn = this.bookingDialog.locator('button[title="Next month"], button[aria-label="Next month"], button[aria-label="Next Month"], [data-testid="ArrowRightIcon"]').first();
      if (await nextMonthBtn.isVisible()) {
        await nextMonthBtn.click({ force: true });
        await this.page.waitForTimeout(800);
      } else {
        break;
      }
    }
    throw new Error(`Could not find any available date within ${maxMonthsToScan} month(s).`);
  }

  /**
   * Step 3: Select the first available time slot.
   * Should be called AFTER selectNearestAvailableDate has returned successfully.
   */
  async selectFirstAvailableTimeSlot(): Promise<void> {
    // 1. First try to find a time slot button or element directly
    const firstSlot = this.bookingDialog
      .locator('p, button, div, li, option')
      .filter({ hasText: /^\d{1,2}:\d{2}/ })
      .first();

    try {
      await firstSlot.waitFor({ state: 'visible', timeout: 3000 });
      await this.clickElement(firstSlot);
      return;
    } catch {
      // Time slot not immediately visible, it might be in a dropdown
    }

    // 2. Try to click the dropdown selector first (might be labelled 'Select a time' or still have the placeholder)
    const dropdownTrigger = this.bookingDialog.locator('div[role="combobox"], [role="button"], input').filter({ hasText: /time/i }).first();
    if (await dropdownTrigger.isVisible()) {
      await this.clickElement(dropdownTrigger);
      
      // Now wait for the options to appear
      const option = this.page.locator('li, [role="option"]').filter({ hasText: /^\d{1,2}:\d{2}/ }).first();
      await option.waitFor({ state: 'visible', timeout: 5000 });
      await this.clickElement(option);
      return;
    }

    // Fallback: just try to click the first thing that looks like a time
    await this.clickElement(firstSlot);
  }

  async confirmBooking(): Promise<void> {
    await this.clickElement(this.bookingDialog.getByRole('button', { name: /confirm\s*&\s*pay/i }));
  }

  async expectBookingSuccess(): Promise<void> {
    // Explicit wait: wait for the success message to appear
    const successMessage = this.page.getByText('Interview booked successfully!');
    await successMessage.waitFor({ state: 'visible', timeout: 15000 });
    await this.expectElementToBeVisible(successMessage);
  }

  /**
   * Helper to assert element is enabled
   */
  private async expectElementToBeEnabled(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(element).toBeEnabled();
  }

  /**
   * Helper to assert element does not have specific text
   */
  private async expectElementNotToHaveText(selector: string | Locator, text: string) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(element).not.toHaveText(text);
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
