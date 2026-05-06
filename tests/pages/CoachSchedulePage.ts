import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface TimeSlot {
  /** Start hour as 2-digit string, e.g. '09' */
  startHour: string;
  /** Start minute as 2-digit string, e.g. '20' */
  startMinute: string;
  /** End hour as 2-digit string, e.g. '10' */
  endHour: string;
  /** End minute as 2-digit string, e.g. '23' */
  endMinute: string;
  /** Date in YYYY-MM-DD format, e.g. '2026-05-30' */
  date: string;
}

export class CoachSchedulePage extends BasePage {
  readonly manageScheduleButton: Locator;
  readonly addSlotButton: Locator;
  readonly createSlotButton: Locator;
  readonly dateInput: Locator;

  constructor(page: Page) {
    super(page);
    this.manageScheduleButton = page.getByRole('button', { name: 'Manage Schedule' });
    this.addSlotButton = page.getByRole('button', { name: 'Add Slot' });
    this.createSlotButton = page.getByRole('button', { name: 'Create' });
    this.dateInput = page.getByRole('textbox');
  }

  /**
   * Navigate to the schedule management section
   */
  async goToManageSchedule(): Promise<void> {
    await this.clickElement(this.manageScheduleButton);
    await this.waitForElement(this.addSlotButton);
  }

  /**
   * Open the Add Slot dialog
   */
  async openAddSlotDialog(): Promise<void> {
    await this.clickElement(this.addSlotButton);
    await this.waitForElement(this.createSlotButton);
  }

  /**
   * Select start time by clicking the start hour display then selecting the minute
   * @param hour - e.g. '09'
   * @param minute - e.g. '20'
   */
  async selectStartTime(hour: string, minute: string): Promise<void> {
    // Start hour display — click to open minute picker
    const startHourDisplay = this.page.getByText(hour, { exact: true }).first();
    await this.clickElement(startHourDisplay);
    // Select the minute from dropdown options
    const minuteOption = this.page.getByRole('option', { name: minute });
    await this.clickElement(minuteOption);
  }

  /**
   * Select end time by finding the combobox showing the end hour, then selecting the minute
   * @param hour - e.g. '10'
   * @param minute - e.g. '23'
   */
  async selectEndTime(hour: string, minute: string): Promise<void> {
    // End time combobox is identified by the hour value it displays
    const endTimeCombobox = this.page.getByRole('combobox').filter({ hasText: hour });
    await this.clickElement(endTimeCombobox);
    // Select the minute from dropdown options
    const minuteOption = this.page.getByRole('option', { name: minute });
    await this.clickElement(minuteOption);
  }

  /**
   * Fill in the date for the slot
   * @param date - e.g. '2026-05-30'
   */
  async fillDate(date: string): Promise<void> {
    await this.fillInput(this.dateInput, date);
  }

  /**
   * Submit the Create button to finalize the slot
   */
  async submitCreateSlot(): Promise<void> {
    await this.clickElement(this.createSlotButton);
  }

  /**
   * Full flow: add a slot with the given time slot configuration
   * @param slot - TimeSlot object with startHour, startMinute, endHour, endMinute, date
   */
  async addSlot(slot: TimeSlot): Promise<void> {
    await this.openAddSlotDialog();
    await this.selectStartTime(slot.startHour, slot.startMinute);
    await this.selectEndTime(slot.endHour, slot.endMinute);
    await this.fillDate(slot.date);
    await this.submitCreateSlot();
  }

  /**
   * Assert the success toast "Availability created" is visible
   */
  async expectSlotCreatedSuccess(): Promise<void> {
    const toast = this.page.getByText('Availability created');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Assert the overlap error toast is visible
   */
  async expectOverlapError(): Promise<void> {
    const toast = this.page.getByText('This time range overlaps an');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Assert the past date error toast is visible
   */
  async expectPastDateError(): Promise<void> {
    const toast = this.page.getByText('Cannot create availability in');
    await toast.waitFor({ state: 'visible', timeout: 10000 });
  }
}
