/// <reference types="node" />

import { defineConfig, devices } from '@playwright/test';

const isHeaded = !process.env.CI && process.argv.includes('--headed');

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 3,
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'artifacts/playwright-report' }],
    ['json', { outputFile: 'artifacts/results/report.json' }],
    ['junit', { outputFile: 'artifacts/results/junit.xml' }],
    ['allure-playwright', { detail: true, resultsDir: 'artifacts/allure-results' }],
  ],
  outputDir: 'artifacts/test-results',
  use: {
    baseURL: 'https://intervu-fe.vercel.app',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    headless: !isHeaded,
    // Slow down actions by 500ms when running headed (for human observation)
    slowMo: isHeaded ? 500 : 0,
    // Wait for page load after navigation
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
    {
      name: 'Microsoft Edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
});
