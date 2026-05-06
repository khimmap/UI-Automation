import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly coachCards: Locator;
  readonly browseCoachesCard: Locator;
  readonly launchQuestionBankCard: Locator;
  readonly findYourCoachButton: Locator;

  constructor(page: Page) {
    super(page);
    this.coachCards = page.locator('.interviewer-card');
    this.browseCoachesCard = page.getByRole('listitem', { name: 'Launch Browse Coaches' });
    this.launchQuestionBankCard = page.getByRole('listitem', { name: 'Launch Question Bank' });
    this.findYourCoachButton = page.getByRole('button', { name: 'Find your coach' });
  }

  async goto(): Promise<void> {
    await this.navigateTo('/landing'); // User script goes to /landing then Login
  }

  async navigateToCoachesList(): Promise<void> {
    if (await this.browseCoachesCard.isVisible()) {
      await this.clickElement(this.browseCoachesCard);
    } else {
      await this.goToFindCoaches();
    }
    
    if (await this.findYourCoachButton.isVisible()) {
      await this.clickElement(this.findYourCoachButton);
    }
  }

  async bookCoach(name: string): Promise<void> {
    // If name is provided, try to find that specific coach
    if (name) {
      const coachCard = this.coachCards.filter({ hasText: name }).first();
      const namedBookNow = coachCard.getByRole('button', { name: /book now/i });

      if (await coachCard.count()) {
        await this.scrollToElement(coachCard);
        await this.clickElement(namedBookNow);
        return;
      }
    }

    // Fallback: book the first available coach as requested by user ("first available slot/coach" concept)
    await this.clickElement(this.page.getByRole('button', { name: /book now/i }).first());
  }
}
