import { Page, TestInfo } from '@playwright/test';

function safeName(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function attachStepScreenshot(
  page: Page,
  testInfo: TestInfo,
  stepName: string,
): Promise<void> {
  const fileName = `step-shots/${safeName(stepName)}-${Date.now()}.png`;
  const imagePath = testInfo.outputPath(fileName);
  await page.screenshot({ path: imagePath, fullPage: true });
  await testInfo.attach(`step-shot-${safeName(stepName)}`, {
    path: imagePath,
    contentType: 'image/png',
  });
}

export async function runStepWithFailureScreenshot(
  page: Page,
  testInfo: TestInfo,
  stepName: string,
  action: () => Promise<void>,
): Promise<void> {
  try {
    await action();
  } catch (error) {
    await attachStepScreenshot(page, testInfo, `failed-${stepName}`);
    throw error;
  }
}
