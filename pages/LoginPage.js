// pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput   = page.locator("//input[@id='login_field']");
    this.passwordInput   = page.locator("//input[@id='password']");
    this.signInButton = page.getByRole('button', { name: 'Sign in', exact: true });
    this.forgotPassword  = page.locator('a[href="/password_reset"]');
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

module.exports = LoginPage;