// tests/login.test.js
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('GitHub Login Page Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC01 - Login page should load correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await expect(page).toHaveURL(/.*login/);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
  });

  test('TC02 - Login page title should be correct', async ({ page }) => {
    await expect(page).toHaveTitle(/Sign in to GitHub/);
  });

  test.only('TC03 - Successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      process.env.GITHUB_USERNAME,
      process.env.GITHUB_PASSWORD
    );
    // After login, should be redirected to dashboard
    await expect(page).toHaveURL('/');
  });

  test.skip('TC04 - Login fails with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.GITHUB_USERNAME, 'wrongpassword123!');
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Incorrect username or password');
  });

  test('TC05 - Login fails with empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.signInButton.click();
    // Should remain on login page
    await expect(page).toHaveURL(/.*login/);
  });

  test('TC06 - Forgot Password link is visible and navigates correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await expect(loginPage.forgotPassword).toBeVisible();
    await loginPage.forgotPassword.click();
    await expect(page).toHaveURL(/.*password_reset/);
  });

});