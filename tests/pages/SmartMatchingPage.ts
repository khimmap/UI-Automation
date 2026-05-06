import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import path from 'path';

export class SmartMatchingPage extends BasePage {
  readonly smartMatchingCard: Locator;
  readonly practiceGoalInput: Locator;
  readonly uploadArea: Locator;
  readonly extractDocumentsButton: Locator;
  readonly confirmFindCoachesButton: Locator;
  readonly matchedSelectionHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.smartMatchingCard = page.getByRole('listitem', { name: 'Launch Smart Matching' });
    this.practiceGoalInput = page.getByRole('textbox', { name: 'E.g., \'I want to practice' });
    // Using label is much more stable and avoids strict mode violations with multiple inputs
    this.uploadArea = page.getByLabel('YOUR RESUMEPDF up to 10MB');
    this.extractDocumentsButton = page.getByRole('button', { name: 'Extract Document(s)' });
    this.confirmFindCoachesButton = page.getByRole('button', { name: 'Confirm & Find Coaches' });
    this.matchedSelectionHeading = page.getByRole('heading', { name: 'Matched Selection' });
  }

  async launchSmartMatching(): Promise<void> {
    await this.clickElement(this.smartMatchingCard);
    await this.waitForElement(this.practiceGoalInput);
  }

  async fillPracticeGoal(goal: string): Promise<void> {
    await this.fillInput(this.practiceGoalInput, goal);
  }

  /**
   * Upload CV from the assets folder
   * @param fileName - Name of the file located in tests/assets/
   */
  async uploadResume(fileName: string): Promise<void> {
    const filePath = path.join(process.cwd(), 'tests', 'assets', fileName);
    console.log(`Uploading file from: ${filePath}`);
    await this.uploadArea.setInputFiles(filePath);
  }

  async extractDocuments(): Promise<void> {
    await this.clickElement(this.extractDocumentsButton);
    // Wait for the next button to be enabled or appear after extraction
    await this.confirmFindCoachesButton.waitFor({ state: 'visible', timeout: 30000 });
  }

  async confirmAndFindCoaches(): Promise<void> {
    await this.clickElement(this.confirmFindCoachesButton);
  }

  async expectMatchedSelectionVisible(): Promise<void> {
    await this.matchedSelectionHeading.waitFor({ state: 'visible', timeout: 15000 });
  }
}
