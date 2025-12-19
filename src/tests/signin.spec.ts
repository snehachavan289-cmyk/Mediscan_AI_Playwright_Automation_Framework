import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage';


test('User can sign in and see dashboard', async ({ page }) => {
  const signInPage = new SignInPage(page);

  await signInPage.navigate();
  await signInPage.login(
    process.env.USER_EMAIL!,
    process.env.USER_PASSWORD!
  );

  await expect(page).toHaveURL(/dashboard/);
});
