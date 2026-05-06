import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto(): Promise<void> {
    await this.navigateTo('/landing');
    const loginLink = this.page.getByRole('link', { name: 'Login' });
    await this.clickElement(loginLink);
  }

  async fillEmail(email: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
    // Press Tab to trigger field validation and move focus to password
    await this.emailInput.press('Tab');
  }

  async fillPassword(password: string): Promise<void> {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.loginButton);
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async loginAndWaitForPath(email: string, password: string, expectedPath: string): Promise<void> {
    // Step 1: Fill in credentials
    await this.fillEmail(email);
    await this.fillPassword(password);

    // Step 2: Click Login and wait for redirect
    await this.clickLogin();

    // Step 3: Wait for URL to change to the expected path
    await this.page.waitForURL(`**${expectedPath}**`, { timeout: 30_000 });

    // Step 4: Wait for the new page to fully load
    await this.page.waitForLoadState('load');
  }

  async expectOnLoginPage(): Promise<void> {
    await this.waitForURL(/\/login/);
    await this.expectElementToBeVisible(this.loginButton);
  }

  async expectTextVisible(text: string): Promise<void> {
    await this.expectElementToContainText('body', text);
  }
}
