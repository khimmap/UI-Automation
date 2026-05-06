import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { CoachData } from '../data/coach.data';

export class AdminCoachPage extends BasePage {
  readonly coachesButton: Locator;
  readonly addCoachButton: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordToggle: Locator;
  readonly profilePictureUrlInput: Locator;
  readonly portfolioUrlInput: Locator;
  readonly experienceYearsInput: Locator;
  readonly currentJobTitleInput: Locator;
  readonly bioInput: Locator;
  readonly createUserButton: Locator;

  constructor(page: Page) {
    super(page);
    this.coachesButton = page.getByRole('button', { name: 'Coaches' });
    this.addCoachButton = page.getByRole('button', { name: 'Add Coach' });
    this.fullNameInput = page.getByRole('textbox', { name: 'Full name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    // The show/hide password toggle — icon button inside the form with no text
    this.showPasswordToggle = page.locator('form').getByRole('button').filter({ hasText: /^$/ });
    this.profilePictureUrlInput = page.getByRole('textbox', { name: 'Profile picture URL' });
    this.portfolioUrlInput = page.getByRole('textbox', { name: 'Portfolio URL' });
    this.experienceYearsInput = page.getByRole('spinbutton', { name: 'Experience years' });
    this.currentJobTitleInput = page.getByRole('textbox', { name: 'Current job title' });
    this.bioInput = page.getByRole('textbox', { name: 'Bio' });
    this.createUserButton = page.getByRole('button', { name: 'Create user' });
  }

  /**
   * Navigate to the Coaches section via the admin nav button
   */
  async goToCoaches(): Promise<void> {
    await this.clickElement(this.coachesButton);
    await this.waitForElement(this.addCoachButton);
  }

  /**
   * Open the Add Coach form/dialog
   */
  async openAddCoachForm(): Promise<void> {
    await this.clickElement(this.addCoachButton);
    await this.waitForElement(this.fullNameInput);
  }

  /**
   * Fill in all coach form fields with the provided data
   * @param data - CoachData object from coach.data.ts
   */
  async fillCoachForm(data: CoachData): Promise<void> {
    await this.fillInput(this.fullNameInput, data.fullName);
    await this.fullNameInput.press('Tab');

    await this.fillInput(this.emailInput, data.email);
    await this.emailInput.press('Tab');

    await this.fillInput(this.passwordInput, data.password);

    // Toggle password visibility (optional — mirrors codegen behaviour)
    await this.showPasswordToggle.click();

    await this.fillInput(this.profilePictureUrlInput, data.profilePictureUrl);
    await this.fillInput(this.portfolioUrlInput, data.portfolioUrl);
    await this.fillInput(this.experienceYearsInput, data.experienceYears);
    await this.fillInput(this.currentJobTitleInput, data.currentJobTitle);
    await this.fillInput(this.bioInput, data.bio);
  }

  /**
   * Submit the Create Coach form
   */
  async submitCreateCoach(): Promise<void> {
    await this.clickElement(this.createUserButton);
  }

  /**
   * Full flow: open form → fill data → submit
   * @param data - CoachData object
   */
  async createCoach(data: CoachData): Promise<void> {
    await this.openAddCoachForm();
    await this.fillCoachForm(data);
    await this.submitCreateCoach();
  }

  /**
   * Assert the coach created success toast is visible
   */
  async expectCoachCreatedSuccess(): Promise<void> {
    const toast = this.page.getByText('Coach created successfully!');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
  }
}
