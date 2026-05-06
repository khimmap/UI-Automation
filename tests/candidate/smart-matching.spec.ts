import { test } from '../fixtures/test';
import { VALID_CREDENTIALS } from '../data/auth.data';
import { SMART_MATCHING_DATA } from '../data/smart-matching.data';
import { attachStepScreenshot, runStepWithFailureScreenshot } from '../utils/failed-step';

test.describe('Candidate - Smart Matching', () => {
  const aliceCandidate = VALID_CREDENTIALS.find(
    u => u.role === 'candidate' && u.email === 'alice@example.com',
  )!;

  test.beforeEach(async ({ loginPage, page }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'login-as-alice', async () => {
      await loginPage.goto();
      await loginPage.loginAndWaitForPath(aliceCandidate.email, aliceCandidate.password, aliceCandidate.expectedPath);
    });
  });

  // ─── TC01: Smart Matching with CV Upload ──────────────────────────────────
  test('TC01 - should find coaches using smart matching and CV upload', async ({ page, smartMatchingPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a candidate can use Smart Matching by uploading their CV.
     *
     * SCENARIO:
     * - Log in as candidate (alice@example.com).
     * - Click "Launch Smart Matching".
     * - Fill in practice goal: "back end".
     * - Upload CV: "AutomationTest_CV_Huynh Viet Khiem.pdf".
     * - Click "Extract Document(s)".
     * - Click "Confirm & Find Coaches".
     *
     * EXPECTED OUTCOME:
     * - "Matched Selection" heading is visible.
     */

    await test.step('Launch Smart Matching from Dashboard', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'launch-smart-matching', async () => {
        await smartMatchingPage.launchSmartMatching();
        await attachStepScreenshot(page, testInfo, 'smart-matching-page');
      });
    });

    await test.step('Fill in practice goal', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-goal', async () => {
        await smartMatchingPage.fillPracticeGoal(SMART_MATCHING_DATA.practiceGoal);
      });
    });

    await test.step('Upload CV from assets', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'upload-cv', async () => {
        await smartMatchingPage.uploadResume(SMART_MATCHING_DATA.resumeFileName);
        await attachStepScreenshot(page, testInfo, 'cv-uploaded');
      });
    });

    await test.step('Extract Documents', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'extract-docs', async () => {
        await smartMatchingPage.extractDocuments();
        await attachStepScreenshot(page, testInfo, 'docs-extracted');
      });
    });

    await test.step('Confirm and Find Coaches', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'confirm-find', async () => {
        await smartMatchingPage.confirmAndFindCoaches();
      });
    });

    await test.step('Verify Matched Selection results', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-results', async () => {
        await smartMatchingPage.expectMatchedSelectionVisible();
        await attachStepScreenshot(page, testInfo, 'matching-results-visible');
      });
    });
  });

  // ─── TC02: Smart Matching without Upload ──────────────────────────────────
  test('TC02 - should find coaches using smart matching without upload', async ({ page, smartMatchingPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a candidate can still find coaches by only providing a practice goal, without uploading CV/JD.
     *
     * SCENARIO:
     * - Log in as candidate.
     * - Launch Smart Matching.
     * - Fill in practice goal.
     * - Click "Confirm & Find Coaches" directly.
     *
     * EXPECTED OUTCOME:
     * - "Matched Selection" heading is visible.
     */

    await test.step('Launch Smart Matching from Dashboard', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'launch-smart-matching', async () => {
        await smartMatchingPage.launchSmartMatching();
      });
    });

    await test.step('Fill in practice goal', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'fill-goal', async () => {
        await smartMatchingPage.fillPracticeGoal(SMART_MATCHING_DATA.practiceGoal);
      });
    });

    await test.step('Confirm and Find Coaches without upload', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'confirm-find-no-upload', async () => {
        await smartMatchingPage.confirmAndFindCoaches();
      });
    });

    await test.step('Verify Matched Selection results', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-results', async () => {
        await smartMatchingPage.expectMatchedSelectionVisible();
        await attachStepScreenshot(page, testInfo, 'matching-results-no-upload');
      });
    });
  });
});
