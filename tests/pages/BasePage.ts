import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to Find Coaches page via Header menu
   */
  async goToFindCoaches() {
    await this.clickElement(this.page.getByRole('link', { name: 'Find Coaches' }));
  }

  /**
   * Navigate to a specific URL and wait for the page to fully load
   * @param url Relative or absolute URL
   */
  async navigateTo(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState('load');
  }

  /**
   * Wait for an element to be visible
   * @param selector CSS selector or Locator
   * @param timeout Optional timeout in ms (default: 10000)
   */
  async waitForElement(selector: string | Locator, timeout = 10000) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible', timeout });
  }

  /**
   * Click on an element
   * @param selector CSS selector or Locator
   */
  async clickElement(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  /**
   * Fill an input field
   * @param selector CSS selector or Locator
   * @param value Value to fill
   */
  async fillInput(selector: string | Locator, value: string) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible' });
    await element.click();   // ensure focus before filling
    await element.clear();
    await element.fill(value);
  }

  /**
   * Get text content of an element
   * @param selector CSS selector or Locator
   */
  async getElementText(selector: string | Locator): Promise<string> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    return (await element.textContent()) || '';
  }

  /**
   * Check if an element is visible
   * @param selector CSS selector or Locator
   */
  async isElementVisible(selector: string | Locator): Promise<boolean> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    return await element.isVisible();
  }

  /**
   * Wait for an element to be visible
   * @param selector CSS selector or Locator
   * @param timeout Optional timeout in ms
   */
  async waitForElement(selector: string | Locator, timeout = 5000) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible', timeout });
  }

  /**
   * Reload the current page
   */
  async reloadPage() {
    await this.page.reload();
  }

  /**
   * Get current page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Scroll to an element
   * @param selector CSS selector or Locator
   */
  async scrollToElement(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.scrollIntoViewIfNeeded();
  }

  /**
   * Wait for a specific URL or pattern
   * @param url URL string or RegExp
   */
  async waitForURL(url: string | RegExp) {
    await this.page.waitForURL(url);
  }

  /**
   * Assert that an element contains specific text
   * @param selector CSS selector or Locator
   * @param text Expected text
   */
  async expectElementToContainText(selector: string | Locator, text: string) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(element).toContainText(text);
  }

  /**
   * Assert that an element is visible
   * @param selector CSS selector or Locator
   */
  async expectElementToBeVisible(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await expect(element).toBeVisible();
  }

  /**
   * Get value of an input field
   * @param selector CSS selector or Locator
   */
  async getInputValue(selector: string | Locator): Promise<string> {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    return await element.inputValue();
  }

  /**
   * Select an option from a dropdown
   * @param selector CSS selector or Locator
   * @param value Option value or label
   */
  async selectOption(selector: string | Locator, value: string | string[]) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible' });
    await element.selectOption(value);
  }

  /**
   * Check a checkbox or radio button
   * @param selector CSS selector or Locator
   */
  async checkElement(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible' });
    await element.check();
  }

  /**
   * Uncheck a checkbox
   * @param selector CSS selector or Locator
   */
  async uncheckElement(selector: string | Locator) {
    const element = typeof selector === 'string' ? this.page.locator(selector) : selector;
    await element.waitFor({ state: 'visible' });
    await element.uncheck();
  }
}
