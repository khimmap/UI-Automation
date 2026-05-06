import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface InterviewTypeData {
  name: string;
  description: string;
  /** e.g. '60 minutes' */
  suggestedDuration: string;
  minPrice: string;
  maxPrice: string;
  /** Category / Type field */
  category: string;
  /** Guiding question field */
  guidingQuestion: string;
}

export class AdminInterviewTypePage extends BasePage {
  readonly interviewTypesButton: Locator;
  readonly createButton: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly suggestedDurationCombobox: Locator;
  readonly minPriceInput: Locator;
  readonly maxPriceInput: Locator;
  readonly categoryInput: Locator;
  readonly guidingQuestionInput: Locator;
  readonly createInterviewTypeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.interviewTypesButton = page.getByRole('button', { name: 'Interview Types' });
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.suggestedDurationCombobox = page.getByRole('combobox', { name: 'Suggested Duration' });
    this.minPriceInput = page.getByRole('spinbutton', { name: 'Min Price' });
    this.maxPriceInput = page.getByRole('spinbutton', { name: 'Max Price' });
    this.categoryInput = page.getByRole('textbox', { name: 'Category / Type' });
    this.guidingQuestionInput = page.getByRole('textbox', { name: 'Guiding question' });
    this.createInterviewTypeButton = page.getByRole('button', { name: 'Create interview type' });
  }

  /**
   * Navigate to the Interview Types section via the nav button
   */
  async goToInterviewTypes(): Promise<void> {
    await this.clickElement(this.interviewTypesButton);
    await this.waitForElement(this.createButton);
  }

  /**
   * Open the Create Interview Type form/dialog
   */
  async openCreateForm(): Promise<void> {
    await this.clickElement(this.createButton);
    await this.waitForElement(this.nameInput);
  }

  /**
   * Fill in the interview type form with the given data
   */
  async fillInterviewTypeForm(data: InterviewTypeData): Promise<void> {
    await this.fillInput(this.nameInput, data.name);
    await this.fillInput(this.descriptionInput, data.description);

    // Select suggested duration
    await this.clickElement(this.suggestedDurationCombobox);
    const durationOption = this.page.getByRole('option', { name: data.suggestedDuration });
    await this.clickElement(durationOption);

    // Fill price range — press Tab after minPrice to move focus to maxPrice
    await this.fillInput(this.minPriceInput, data.minPrice);
    await this.minPriceInput.press('Tab');
    await this.fillInput(this.maxPriceInput, data.maxPrice);

    // Fill category and guiding question
    await this.fillInput(this.categoryInput, data.category);
    await this.fillInput(this.guidingQuestionInput, data.guidingQuestion);
  }

  /**
   * Submit the Create Interview Type form
   */
  async submitCreateForm(): Promise<void> {
    await this.clickElement(this.createInterviewTypeButton);
  }

  /**
   * Full flow: open form → fill data → submit
   */
  async createInterviewType(data: InterviewTypeData): Promise<void> {
    await this.openCreateForm();
    await this.fillInterviewTypeForm(data);
    await this.submitCreateForm();
  }

  /**
   * Assert that the newly created interview type label appears on the page
   * @param name - The name of the created interview type
   */
  async expectInterviewTypeVisible(name: string): Promise<void> {
    const label = this.page.getByLabel(name);
    await label.waitFor({ state: 'visible', timeout: 10000 });
  }
}
