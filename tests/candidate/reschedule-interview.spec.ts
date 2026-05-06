import { test, expect } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';

test.describe('Candidate Interview Management', () => {
  const candidate = VALID_CREDENTIALS.find(u => u.role === 'candidate')!;

  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(candidate.email, candidate.password);
    await page.waitForURL(`**${candidate.expectedPath}**`, { waitUntil: 'commit' });
  });

  test('should reschedule a booked interview round successfully', async ({ myInterviewsPage, coachProfilePage }) => {
    // Navigate to My Interviews page
    await myInterviewsPage.goToMyInterviews();

    // 1. Open Reschedule Dialog
    await myInterviewsPage.openRescheduleDialog();

    // 2. Reuse calendar logic from CoachProfilePage
    await coachProfilePage.selectNearestAvailableDate();
    await coachProfilePage.selectFirstAvailableTimeSlot();

    // 3. Fill reason and confirm
    const rescheduleReason = 'I want to reschedule due to my personal issue';
    await myInterviewsPage.confirmReschedule(rescheduleReason);

    // Verify success
    await myInterviewsPage.expectInterviewRescheduled();
  });
});
