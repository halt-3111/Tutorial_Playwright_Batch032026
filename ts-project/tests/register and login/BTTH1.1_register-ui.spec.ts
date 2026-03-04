import { test, expect } from '@playwright/test';
import { register } from 'node:module';

test.describe('Register Page UI Verification', () => {

  test('Verify Register form UI elements are displayed correctly', async ({ page }) => {

    // Truy cập trang Register
    await page.goto('https://buggy.justtestit.org/register');

    // Kiểm tra tiêu đề form
    await expect(page.locator('h2')).toHaveText('Register with Buggy Cars Rating');

    // Kiểm tra các input hiển thị ban đầu
    await expect(page.locator('#username')).toBeVisible();
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#confirmPassword')).toBeVisible();

    // Kiểm tra hiển thị button
    await expect(page.getByRole('button',{name: "Register"})).toBeDisabled();
    await expect(page.getByRole('button',{name: "Cancel"})).toBeEnabled();

  });

});