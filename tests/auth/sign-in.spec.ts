import { expect, test } from '../fixtures/test';
import {
  INVALID_CREDENTIALS,
  VALID_CREDENTIALS,
  VALIDATION_MESSAGES,
} from '../data/auth.data';
import {
  attachStepScreenshot,
  runStepWithFailureScreenshot,
} from '../utils/failed-step';

test.describe('Sign in', () => {
  /**
   * DESCRIPTION: Sign In Test Suite
   * 
   * This test suite validates the authentication flow for the Intervu application.
   * It covers:
   * - Valid login scenarios for three user roles (candidate, coach, admin)
   * - Invalid credential scenarios (wrong password, unknown email, invalid format)
   * - Form validation scenarios (required field validation)
   * 
   * All tests use valid credentials and navigate to role-specific dashboards upon successful login.
   * Invalid scenarios verify appropriate error messages and remain on the login page.
   */

  test.beforeEach(async ({ page, loginPage }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'open-login-page', async () => {
      await loginPage.goto();
      await loginPage.expectOnLoginPage();
    });
  });

  for (const account of VALID_CREDENTIALS) {
    test(`login successfully as ${account.role} (${account.email})`, async ({ page, loginPage }, testInfo) => {
      /**
       * TEST OBJECTIVE: Verify that a valid ${account.role} account can successfully authenticate
       * 
       * SCENARIO:
       * - Open the login page
       * - Submit valid credentials: email (${account.email}) and password
       * - System processes authentication request
       * 
       * EXPECTED OUTCOME:
       * - User is successfully authenticated
       * - User is redirected to ${account.expectedPath} (the role-specific dashboard)
       * - Welcome message "${account.expectedText}" is displayed
       * 
       * BUSINESS VALUE: Ensures that all three user roles (candidate, coach, admin) can access
       * their respective dashboards with valid credentials
       */
      await runStepWithFailureScreenshot(page, testInfo, `sign-in-${account.role}`, async () => {
        await loginPage.loginAndWaitForPath(account.email, account.password, account.expectedPath);
      });

      await test.step('Verify user redirected to correct page', async () => {
        await runStepWithFailureScreenshot(page, testInfo, `verify-redirect-${account.role}`, async () => {
          await expect(page).toHaveURL(new RegExp(`${account.expectedPath}$`));
          await loginPage.expectTextVisible(account.expectedText);
          await attachStepScreenshot(page, testInfo, `final-redirect-${account.role}`);
        });
      });
    });
  }

  for (const invalid of INVALID_CREDENTIALS) {
    test(`show error for ${invalid.caseName}`, async ({ page, loginPage }, testInfo) => {
      /**
       * TEST OBJECTIVE: Verify that the system rejects invalid credentials with appropriate error message
       * 
       * SCENARIO: ${invalid.caseName}
       * - Open the login page
       * - Submit invalid credentials:
       *   • Email: ${invalid.email}
       *   • Password: ${invalid.password}
       * 
       * EXPECTED OUTCOME:
       * - Authentication is rejected
       * - Error message "${invalid.expectedErrorText}" is displayed
       * - User remains on the login page (URL unchanged)
       * - User can attempt login again
       * 
       * BUSINESS VALUE: Ensures system security by preventing unauthorized access and
       * providing clear feedback to users about why their login attempt failed
       */
      await test.step(`Submit invalid credential: ${invalid.caseName}`, async () => {
        await runStepWithFailureScreenshot(page, testInfo, `invalid-login-${invalid.caseName}`, async () => {
          await loginPage.login(invalid.email, invalid.password);
        });
      });

      await test.step('Verify error message and stay at login page', async () => {
        await runStepWithFailureScreenshot(page, testInfo, `verify-error-${invalid.caseName}`, async () => {
          await loginPage.expectOnLoginPage();
          await loginPage.expectTextVisible(invalid.expectedErrorText);
          await attachStepScreenshot(page, testInfo, `final-error-${invalid.caseName}`);
        });
      });
    });
  }

  test('show validation messages when email and password are empty', async ({ page, loginPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that form-level validation prevents submission of empty forms
     * 
     * SCENARIO: Empty Form Submission
     * - Open the login page (all form fields empty by default)
     * - Click the Login button without entering any credentials
     * 
     * EXPECTED OUTCOME:
     * - Form submission is blocked
     * - Validation messages appear for both fields:
     *   • Email field: "${VALIDATION_MESSAGES.emailRequired}"
     *   • Password field: "${VALIDATION_MESSAGES.passwordRequired}"
     * - User remains on the login page
     * 
     * BUSINESS VALUE: Ensures basic input validation works and guides users to complete
     * required fields before attempting to authenticate
     */
    await test.step('Submit empty form', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-empty-form', async () => {
        await loginPage.clickLogin();
      });
    });

    await test.step('Verify required field messages', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-empty-validation', async () => {
        await loginPage.expectTextVisible(VALIDATION_MESSAGES.emailRequired);
        await loginPage.expectTextVisible(VALIDATION_MESSAGES.passwordRequired);
        await attachStepScreenshot(page, testInfo, 'final-empty-validation');
      });
    });
  });

  test('show validation message when password is empty', async ({ page, loginPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that form validation detects missing required fields (password)
     * 
     * SCENARIO: Partial Form Submission (Email Only)
     * - Open the login page
     * - Enter a valid email address (alice@example.com) in the email field
     * - Leave password field empty
     * - Click the Login button
     * 
     * EXPECTED OUTCOME:
     * - Form submission is blocked due to missing password
     * - Validation message appears: "${VALIDATION_MESSAGES.passwordRequired}"
     * - Email field retains its value (not cleared by validation)
     * - User remains on the login page
     * 
     * BUSINESS VALUE: Ensures field-level validation works correctly and provides
     * specific guidance to users about which fields are missing
     */
    await test.step('Submit form with only email', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'submit-missing-password', async () => {
        await loginPage.fillEmail('alice@example.com');
        await loginPage.clickLogin();
      });
    });

    await test.step('Verify password required message', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-password-required', async () => {
        await loginPage.expectTextVisible(VALIDATION_MESSAGES.passwordRequired);
        await attachStepScreenshot(page, testInfo, 'final-password-required');
      });
    });
  });
});
