import { test as base, expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SignUpPage } from '../pages/SignUpPage';
import { HomePage } from '../pages/HomePage';
import { CoachProfilePage } from '../pages/CoachProfilePage';
import { CoachDashboardPage } from '../pages/CoachDashboardPage';
import { CoachSchedulePage } from '../pages/CoachSchedulePage';
import { AdminInterviewTypePage } from '../pages/AdminInterviewTypePage';
import { AdminReportPage } from '../pages/AdminReportPage';
import { AdminCoachPage } from '../pages/AdminCoachPage';
import { SmartMatchingPage } from '../pages/SmartMatchingPage';
import { MyInterviewsPage } from '../pages/MyInterviewsPage';

type TestFixtures = {
  loginPage: LoginPage;
  signUpPage: SignUpPage;
  homePage: HomePage;
  coachProfilePage: CoachProfilePage;
  coachDashboardPage: CoachDashboardPage;
  coachSchedulePage: CoachSchedulePage;
  adminInterviewTypePage: AdminInterviewTypePage;
  adminReportPage: AdminReportPage;
  adminCoachPage: AdminCoachPage;
  smartMatchingPage: SmartMatchingPage;
  myInterviewsPage: MyInterviewsPage;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  coachProfilePage: async ({ page }, use) => {
    await use(new CoachProfilePage(page));
  },
  coachDashboardPage: async ({ page }, use) => {
    await use(new CoachDashboardPage(page));
  },
  coachSchedulePage: async ({ page }, use) => {
    await use(new CoachSchedulePage(page));
  },
  adminInterviewTypePage: async ({ page }, use) => {
    await use(new AdminInterviewTypePage(page));
  },
  adminReportPage: async ({ page }, use) => {
    await use(new AdminReportPage(page));
  },
  adminCoachPage: async ({ page }, use) => {
    await use(new AdminCoachPage(page));
  },
  smartMatchingPage: async ({ page }, use) => {
    await use(new SmartMatchingPage(page));
  },
  myInterviewsPage: async ({ page }, use) => {
    await use(new MyInterviewsPage(page));
  },
});

export { expect };
export type { Page };
