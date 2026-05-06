import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type ResolutionType = 'Refund' | 'Dismiss' | 'Warning';

export class AdminReportPage extends BasePage {
  readonly interviewReportsButton: Locator;
  readonly resolutionTypeCombobox: Locator;
  readonly executeResolutionButton: Locator;
  readonly confirmAndExecuteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.interviewReportsButton = page.getByRole('button', { name: 'Interview Reports' });
    this.resolutionTypeCombobox = page.getByRole('combobox', { name: 'Resolution Type' });
    this.executeResolutionButton = page.getByRole('button', { name: 'Execute Resolution' });
    this.confirmAndExecuteButton = page.getByRole('button', { name: 'Confirm & Execute' });
  }

  /**
   * Navigate to the Interview Reports section
   */
  async goToInterviewReports(): Promise<void> {
    await this.clickElement(this.interviewReportsButton);
    // Wait for at least one report row action button to appear
    await this.page.waitForLoadState('load');
  }

  /**
   * Open the action menu on the first report row that has "Pending" status.
   * Finds the row containing "Pending" and clicks the icon (3-dot) button within it.
   */
  async openFirstPendingReportActionMenu(): Promise<void> {
    // Find the first cell with "Pending" status text
    const pendingCell = this.page.getByText('Pending').first();
    await this.waitForElement(pendingCell);

    // Navigate to the parent row and find its action button (icon button with empty text)
    const pendingRow = pendingCell.locator('xpath=ancestor::tr').first();
    const actionButton = pendingRow
      .getByRole('button')
      .filter({ hasText: /^$/ })
      .first();

    await this.clickElement(actionButton);
  }

  /**
   * Click on "Resolution Detail" section to expand it
   */
  async openResolutionDetail(): Promise<void> {
    const resolutionDetailTab = this.page.getByText('Resolution Detail');
    await this.clickElement(resolutionDetailTab);
    await this.waitForElement(this.resolutionTypeCombobox);
  }

  /**
   * Select a resolution type from the combobox
   * @param type - 'Refund' | 'Dismiss' | 'Warning'
   */
  async selectResolutionType(type: ResolutionType): Promise<void> {
    await this.clickElement(this.resolutionTypeCombobox);
    const option = this.page.getByRole('option', { name: type });
    await this.clickElement(option);
  }

  /**
   * Click Execute Resolution to open confirmation dialog
   */
  async clickExecuteResolution(): Promise<void> {
    await this.clickElement(this.executeResolutionButton);
    await this.waitForElement(this.confirmAndExecuteButton);
  }

  /**
   * Confirm the resolution in the confirmation dialog
   */
  async confirmExecution(): Promise<void> {
    await this.clickElement(this.confirmAndExecuteButton);
  }

  /**
   * Full flow: open first report → open resolution detail → select type → execute → confirm
   * @param resolutionType - Resolution type to apply
   */
  async resolveFirstReport(resolutionType: ResolutionType): Promise<void> {
    await this.openFirstReportActionMenu();
    await this.openResolutionDetail();
    await this.selectResolutionType(resolutionType);
    await this.clickExecuteResolution();
    await this.confirmExecution();
  }

  /**
   * Assert the resolution success toast is visible
   */
  async expectResolvedSuccessfully(): Promise<void> {
    const toast = this.page.getByText('Report resolved successfully');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
  }
}
