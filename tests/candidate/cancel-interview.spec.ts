import { test, expect } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';

test.describe('Candidate Interview Management', () => {
  const candidate = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(candidate.email, candidate.password);
    await page.waitForURL(`**${candidate.expectedPath}**`, { waitUntil: 'commit' });
  });

  test('should cancel a booked interview round successfully', async ({ myInterviewsPage }) => {
    // Navigate to My Interviews page
    await myInterviewsPage.goToMyInterviews();

    // Perform cancellation
    await myInterviewsPage.cancelFirstInterview();

    // Verify success message
    await myInterviewsPage.expectInterviewCancelled();
  });
});
