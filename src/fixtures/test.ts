import { test as base, type APIRequestContext } from "@playwright/test";
import { env } from "../config/env";
import { LoginPage } from "../pages/LoginPage";

type FrameworkFixtures = {
  apiContext: APIRequestContext;
  loginPage: LoginPage;
};

export const test = base.extend<FrameworkFixtures>({
  apiContext: async ({ playwright }, use) => {
    const apiContext = await playwright.request.newContext({
      baseURL: env.apiBaseUrl,
    });

    try {
      await use(apiContext);
    } finally {
      await apiContext.dispose();
    }
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from "@playwright/test";
