import type { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly flashMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.submitButton = page.getByRole("button", { name: "Login" });
    this.flashMessage = page.locator("#flash");
  }

  async goto(): Promise<void> {
    await this.page.goto("/login");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getFlashMessage(): Promise<string> {
    return (await this.flashMessage.innerText()).trim();
  }

  async logout(): Promise<void> {
    await this.page.getByRole("link", { name: "Logout" }).click();
  }
}
