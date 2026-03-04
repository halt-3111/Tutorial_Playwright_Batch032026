import { expect, test } from '@playwright/test';

test('Register and login successfully', async ({ page }) => {
  // Navigate to the registration page
  await page.goto('https://buggy.justtestit.org/register');

    // Fill in the registration form
    const uniqueUsername = `user${Date.now()}`;
    const password = 'Password123!';

    // Fill thông tin hợp lệ
    await page.locator('#username').fill(uniqueUsername);
    await page.locator('#firstName').fill('Ha');
    await page.locator('#lastName').fill('Le');
    await page.locator('#password').fill(password);
    await page.locator('#confirmPassword').fill(password);

    // Click Register
    await page.getByRole('button', { name: 'Register' }).click();
    await page.waitForLoadState('networkidle');

    // Verify successful registration
    await expect(page.getByText('Registration is successful')).toBeVisible();

    // Login Flow with the registered account
    // Verify redirect về login
    await page.goto('https://buggy.justtestit.org/');

    //LOGIN
    await page.locator('input[name="login"]').fill(uniqueUsername);
    await page.locator('input[name="password"]').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();

    //VERIFY LOGIN SUCCESS
    await expect(page.getByRole('link',{name: "Profile"})).toBeVisible(); 
    await expect(page.getByRole('link',{name: "Logout"})).toBeVisible();  
});