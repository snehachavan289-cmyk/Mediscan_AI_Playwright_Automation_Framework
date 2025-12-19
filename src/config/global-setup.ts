import { chromium, FullConfig } from '@playwright/test';
import { loadEnvConfig } from './env.config';
import path from 'path';

async function globalSetup(config: FullConfig) {
  const env = process.env.ENV || 'stage';
  const { baseUrl, email, password } = loadEnvConfig(env);

  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(`${baseUrl}/signin`);
  await page.getByPlaceholder('Email').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.waitForURL(/dashboard/);

  await page.context().storageState({
    path: path.resolve('storageState.json'),
  });

  await browser.close();
}

export default globalSetup;
