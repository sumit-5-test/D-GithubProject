// pages/HomePage.js
class HomePage {
  constructor(page) {
    this.page = page;

    // Locators
    this.avatar           = page.locator('img.avatar-user').first();
    this.dashboardFeed    = page.locator('[data-test-selector="dashboard-feed"], .js-dashboard-item, .news').first();
    this.createNewButton  = page.locator('span.Button-label:visible');
    this.searchBox        = page.locator('[data-target="qbsearch-input.inputButton"], input[name="q"]').first();
    this.exploreLink      = page.locator("page.locator('#_r_k_--label')")
    this.marketplaceLink   = page.getByText("page.getByText('Marketplace', { exact: true })")
    this.topRepositories  = page.locator('[aria-label="Your repositories"]');
    this.profileMenu      = page.locator("page.getByRole('img', { name: 'User avatar' })");
    this.signOutMenuItem  = page.getByText('Sign out', { exact: true }).last();
  }

  async navigate() {
    await this.page.goto('/');
  }

  async isLoggedIn() {
    return await this.avatar.isVisible();
  }

  async clickCreateNew() {
    await this.createNewButton.click();
  }

  async clickExplore() {
    await this.exploreLink.click();
  }

  async clickMarketplace() {
    await this.marketplaceLink.click();
  }

  async openProfileMenu() {
    await this.profileMenu.click();
  }

  async signOut() {
    await this.openProfileMenu();
    await this.signOutMenuItem.click();
  }

  async getPageTitle() {
    return await this.page.title();
  }
}

module.exports = HomePage;