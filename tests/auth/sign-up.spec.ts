import { expect, test } from '../fixtures/test';
import {
  DUPLICATE_SIGN_UP_USER,
  INVALID_SIGN_UP_CASES,
  VALID_SIGN_UP_USER,
} from '../data/sign-up.data';
import {
  attachStepScreenshot,
  runStepWithFailureScreenshot,
} from '../utils/failed-step';

test.describe('Sign up', () => {
  /**
   * DESCRIPTION: Sign Up Test Suite
   * 
   * This test suite validates the user registration flow for the Intervu application.
   * It covers:
   * - Valid account creation for new users
   * - Duplicate email prevention (security/uniqueness constraint)
   * - Form validation scenarios (required fields, email format, password requirements)
   * 
   * All valid scenarios complete registration and display success confirmation.
   * Invalid scenarios verify appropriate error messages and prevent registration.
   */

  test.beforeEach(async ({ page, signUpPage }, testInfo) => {
    await runStepWithFailureScreenshot(page, testInfo, 'open-sign-up-page', async () => {
      await signUpPage.goto();
      await signUpPage.expectOnSignUpPage();
    });
  });

  test('create account successfully', async ({ page, signUpPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that a new user can successfully create an account
     * 
     * SCENARIO: Valid Account Registration
     * - Open the sign-up page
     * - Fill in all required fields with valid data:
     *   • Full Name: "${VALID_SIGN_UP_USER.fullName}"
     *   • Email: "${VALID_SIGN_UP_USER.email}"
     *   • Password: "${VALID_SIGN_UP_USER.password}" (meets minimum length requirement)
     * - Submit the registration form
     * 
     * EXPECTED OUTCOME:
     * - Account is successfully created in the system
     * - User is registered with the provided credentials
     * - Success message "${VALID_SIGN_UP_USER.expectedSuccessText}" is displayed
     * - User can now log in with the new account
     * 
     * BUSINESS VALUE: Ensures the core registration flow works end-to-end and
     * new users can create accounts and gain access to the platform
     */
    await runStepWithFailureScreenshot(page, testInfo, 'submit-valid-sign-up', async () => {
      await signUpPage.signUp(
        VALID_SIGN_UP_USER.fullName,
        VALID_SIGN_UP_USER.email,
        VALID_SIGN_UP_USER.password,
      );
    });

    await test.step('Verify registration success', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-sign-up-success', async () => {
        await signUpPage.expectTextVisible(VALID_SIGN_UP_USER.expectedSuccessText);
        await attachStepScreenshot(page, testInfo, 'final-sign-up-success');
      });
    });
  });

  test('show duplicate email error', async ({ page, signUpPage }, testInfo) => {
    /**
     * TEST OBJECTIVE: Verify that the system prevents registration with an email that already exists
     * 
     * SCENARIO: Duplicate Email Registration Attempt
     * - Open the sign-up page
     * - Attempt to create an account with email "${DUPLICATE_SIGN_UP_USER.email}"
     * - This email is already registered in the system
     * - Submit the registration form
     * 
     * EXPECTED OUTCOME:
     * - Registration is rejected
     * - Error message "Email already exists" is displayed
     * - User remains on the sign-up page
     * - No duplicate account is created
     * - User is prompted to use a different email or log in
     * 
     * BUSINESS VALUE: Ensures data integrity by preventing duplicate accounts and
     * maintains unique email constraint in the database
     */
    await runStepWithFailureScreenshot(page, testInfo, 'submit-duplicate-sign-up', async () => {
      await signUpPage.signUp(
        DUPLICATE_SIGN_UP_USER.fullName,
        DUPLICATE_SIGN_UP_USER.email,
        DUPLICATE_SIGN_UP_USER.password,
      );
    });

    await test.step('Verify duplicate email error', async () => {
      await runStepWithFailureScreenshot(page, testInfo, 'verify-duplicate-sign-up', async () => {
        await signUpPage.expectTextVisible('Email already exists');
        await attachStepScreenshot(page, testInfo, 'final-sign-up-duplicate');
      });
    });
  });

  for (const invalidCase of INVALID_SIGN_UP_CASES) {
    test(`show validation for ${invalidCase.caseName}`, async ({ page, signUpPage }, testInfo) => {
      /**
       * TEST OBJECTIVE: Verify form validation prevents registration with invalid or incomplete data
       * 
       * SCENARIO: Validation Test - ${invalidCase.caseName}
       * - Open the sign-up page
       * - Fill in the form with test data:
       *   • Full Name: "${invalidCase.fullName || '(empty)'}"
       *   • Email: "${invalidCase.email || '(empty)'}"
       *   • Password: "${invalidCase.password || '(empty)'}"
       * - Submit the registration form
       * 
       * EXPECTED OUTCOME:
       * - Form submission is blocked due to validation failure
       * - Specific error message is displayed: "${invalidCase.expectedErrorText}"
       * - User remains on the sign-up page
       * - No account is created
       * - User can correct the input and try again
       * 
       * BUSINESS VALUE: Ensures data quality and provides clear guidance to users about
       * acceptable input formats (email validity, password minimum length, required fields)
       */
      await runStepWithFailureScreenshot(page, testInfo, `submit-${invalidCase.caseName}`, async () => {
        await signUpPage.signUp(invalidCase.fullName, invalidCase.email, invalidCase.password);
      });

      await test.step('Verify validation message', async () => {
        await runStepWithFailureScreenshot(page, testInfo, `verify-${invalidCase.caseName}`, async () => {
          await signUpPage.expectTextVisible(invalidCase.expectedErrorText);
          await attachStepScreenshot(page, testInfo, `final-${invalidCase.caseName}`);
        });
      });
    });
  }
});
