import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CoachDashboardPage extends BasePage {
  readonly operationsButton: Locator;
  readonly myServicesLink: Locator;
  readonly addServiceButton: Locator;
  readonly interviewTypeCombobox: Locator;
  readonly priceInput: Locator;
  readonly addServiceSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.operationsButton = page.getByRole('button', { name: 'Operations' });
    this.myServicesLink = page.getByRole('link', { name: 'My Services' });
    this.addServiceButton = page.getByRole('button', { name: 'Add Service' });
    this.interviewTypeCombobox = page.getByRole('combobox', { name: 'Interview Type' });
    this.priceInput = page.getByRole('spinbutton', { name: 'Your Price' });
    this.addServiceSubmitButton = page.getByRole('button', { name: 'Add service' });
  }

  /**
   * Open the Operations dropdown in the nav menu
   */
  async openOperationsMenu(): Promise<void> {
    await this.clickElement(this.operationsButton);
    await this.waitForElement(this.myServicesLink);
  }

  /**
   * Navigate to the My Services page via Operations > My Services
   */
  async goToMyServices(): Promise<void> {
    await this.openOperationsMenu();
    await this.clickElement(this.myServicesLink);
    await this.page.waitForLoadState('load');
  }

  /**
   * Open the Add Service dialog/form
   */
  async openAddServiceForm(): Promise<void> {
    await this.clickElement(this.addServiceButton);
    await this.waitForElement(this.interviewTypeCombobox);
  }

  /**
   * Select an interview type from the dropdown
   * @param typeName - e.g. 'Technical Interview (Coding)'
   */
  async selectInterviewType(typeName: string): Promise<void> {
    await this.clickElement(this.interviewTypeCombobox);
    const option = this.page.getByRole('option', { name: typeName });
    await this.waitForElement(option);
    await this.clickElement(option);
  }

  /**
   * Fill in the price field
   * @param price - e.g. '200000'
   */
  async fillPrice(price: string): Promise<void> {
    await this.fillInput(this.priceInput, price);
  }

  /**
   * Submit the add service form
   */
  async submitAddService(): Promise<void> {
    await this.clickElement(this.addServiceSubmitButton);
  }

  /**
   * Add a service from start to finish
   * @param typeName - Interview type to select
   * @param price - Price in VND or any currency unit
   */
  async addService(typeName: string, price: string): Promise<void> {
    await this.openAddServiceForm();
    await this.selectInterviewType(typeName);
    await this.fillPrice(price);
    await this.submitAddService();
  }

  /**
   * Assert the success toast message is visible
   */
  async expectServiceCreatedSuccess(): Promise<void> {
    const successToast = this.page.getByText(/Coach interview service created successfully/i);
    await successToast.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Assert the duplicate service error toast is visible
   */
  async expectDuplicateServiceError(): Promise<void> {
    const errorToast = this.page.getByText('Coach already offers this');
    await errorToast.waitFor({ state: 'visible', timeout: 10000 });
  }
}
