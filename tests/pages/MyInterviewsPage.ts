import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyInterviewsPage extends BasePage {
  readonly myInterviewsLink: Locator;
  readonly cancelButton: Locator;
  readonly confirmCancelButton: Locator;
  readonly successMessage: Locator;

  readonly rescheduleButton: Locator;
  readonly rescheduleDialog: Locator;
  readonly reasonInput: Locator;
  readonly confirmRescheduleButton: Locator;
  readonly rescheduleSuccessMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.myInterviewsLink = page.getByRole('listitem', { name: 'Launch Interviews' })
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.confirmCancelButton = page.getByRole('button', { name: 'Cancel Interview' });
    this.successMessage = page.getByText('Interview round cancelled');

    this.rescheduleButton = page.getByRole('button', { name: 'Reschedule' });
    this.rescheduleDialog = page.getByRole('dialog');
    this.reasonInput = page.getByRole('textbox', { name: 'Why do you want to reschedule' });
    this.confirmRescheduleButton = page.getByRole('button', { name: 'Confirm' }); // Assuming standard confirm button, update if different
    this.rescheduleSuccessMessage = page.getByText('Interview rescheduled successfully'); // Update if different
  }

  async goToMyInterviews(): Promise<void> {
    await this.clickElement(this.myInterviewsLink);
  }

  /**
   * Cancels the first available interview in the list
   */
  async cancelFirstInterview(): Promise<void> {
    await this.clickElement(this.cancelButton.first());
    await this.clickElement(this.confirmCancelButton);
  }

  async expectInterviewCancelled(): Promise<void> {
    await this.expectElementToBeVisible(this.successMessage);
  }

  /**
   * Clicks the Reschedule button for the first available interview
   */
  async openRescheduleDialog(): Promise<void> {
    await this.clickElement(this.rescheduleButton.first());
    await this.expectElementToBeVisible(this.rescheduleDialog);
    
    // Explicitly wait for the calendar to render (wait for Month Year label)
    const monthLabel = this.rescheduleDialog
      .locator('p, div, span, h6')
      .filter({ hasText: /^[A-Za-z]+\s+\d{4}$/ })
      .first();
    await this.expectElementToBeVisible(monthLabel);
  }

  /**
   * Fills reason and confirms reschedule
   */
  async confirmReschedule(reason: string): Promise<void> {
    await this.fillInput(this.reasonInput, reason);
    const confirmBtn = this.rescheduleDialog.getByRole('button', { name: /reschedule|confirm/i });
    await this.clickElement(confirmBtn);
  }

  async expectInterviewRescheduled(): Promise<void> {
    // 1. Assert it goes back to the initial "My Interviews" page
    await this.page.waitForURL(/.*\/interview/);
    
    // 2. Assert the Reschedule button is now disabled
    await expect(this.rescheduleButton.first()).toBeDisabled();
  }
}
