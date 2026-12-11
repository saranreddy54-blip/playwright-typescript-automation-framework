import { env } from "../../src/config/env";
import { expect, test } from "../../src/fixtures/test";

test.describe("Login", () => {
  test("allows a valid demo user to sign in", async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(env.demoUsername, env.demoPassword);

    await expect(page).toHaveURL(/\/secure$/);
    expect(await loginPage.getFlashMessage()).toContain(
      "You logged into a secure area!",
    );
  });

  test("rejects invalid credentials", async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login("invalid-user", "invalid-password");

    await expect(page).toHaveURL(/\/login$/);
    expect(await loginPage.getFlashMessage()).toContain(
      "Your username is invalid!",
    );
  });
});
