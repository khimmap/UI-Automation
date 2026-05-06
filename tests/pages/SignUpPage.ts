import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SignUpPage extends BasePage {
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;

  constructor(page: Page) {
    super(page);
    this.fullNameInput = page.getByLabel('Full Name');
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
  }

  async goto(): Promise<void> {
    await this.navigateTo('/signup');
  }

  async fillFullName(fullName: string): Promise<void> {
    await this.fillInput(this.fullNameInput, fullName);
  }

  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickSignUp(): Promise<void> {
    await this.clickElement(this.signUpButton);
  }

  async signUp(fullName: string, email: string, password: string): Promise<void> {
    await this.fillFullName(fullName);
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSignUp();
  }

  async expectOnSignUpPage(): Promise<void> {
    await this.waitForURL(/\/signup/);
    await this.expectElementToBeVisible(this.signUpButton);
  }

  async expectTextVisible(text: string): Promise<void> {
    await this.expectElementToContainText('body', text);
  }
}
