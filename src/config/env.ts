import "dotenv/config";

function getUrl(name: string, defaultValue: string): string {
  const value = process.env[name] ?? defaultValue;

  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch {
    throw new Error(`Environment variable ${name} must be a valid URL.`);
  }
}

export const env = {
  uiBaseUrl: getUrl("UI_BASE_URL", "https://the-internet.herokuapp.com"),
  apiBaseUrl: getUrl("API_BASE_URL", "https://jsonplaceholder.typicode.com"),
  demoUsername: process.env.DEMO_USERNAME ?? "tomsmith",
  demoPassword: process.env.DEMO_PASSWORD ?? "SuperSecretPassword!",
};
