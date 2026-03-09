// tests/homepage.test.js
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

// Shared login state - login once before all tests in this suite
test.describe('GitHub Home Page Tests (Post Login)', () => {

  // Login before all tests in this block
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      process.env.GITHUB_USERNAME,
      process.env.GITHUB_PASSWORD
    );
    // Wait until redirected to dashboard
    await page.waitForURL('/');
  });

  test('TC07 - Dashboard loads after successful login', async ({ page }) => {
    const homePage = new HomePage(page);
    const loggedIn = await homePage.isLoggedIn();
    expect(loggedIn).toBeTruthy();
  });

  test('TC08 - Home page title is correct', async ({ page }) => {
    const homePage = new HomePage(page);
    const title = await homePage.getPageTitle();
    expect(title).toContain('GitHub');
  });

  test('TC09 - Home page URL is the dashboard', async ({ page }) => {
    await expect(page).toHaveURL('/');
  });

  test('TC10 - Create new repository button is visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.createNewButton).toBeVisible();
  });

  test('TC11 - Clicking Create New navigates to new repo page', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickCreateNew();
    await expect(page).toHaveURL(/.*new/);
  });

  test.skip('TC12 - Explore link is visible and navigates correctly', async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.exploreLink).toBeVisible();
    await homePage.clickExplore();
    await expect(page).toHaveURL(/.*explore/);
  });

  test.skip('TC13 - Marketplace link is visible and navigates correctly', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.clickMarketplace();
    await expect(page).toHaveURL(/.*marketplace/);
  });

  test('TC14 - User avatar is visible on dashboard', async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.avatar).toBeVisible();
  });

  test.skip('TC15 - User can sign out successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.signOut();
    // After sign out, user should be back on homepage without being logged in
    await expect(page).toHaveURL(/github\.com/);
    await expect(homePage.avatar).not.toBeVisible();
  });

});