# Playwright TypeScript Automation Framework

A portfolio-ready UI and API test framework built with Playwright and TypeScript.
It demonstrates Page Object Model design, reusable fixtures, environment-based
configuration, positive and negative scenarios, failure artifacts, HTML reports,
code quality checks, and GitHub Actions CI.

All examples use public demo applications and synthetic test data:

- UI: [The Internet](https://the-internet.herokuapp.com), including its published
  demonstration login.
- API: [JSONPlaceholder](https://jsonplaceholder.typicode.com). Its POST endpoint
  returns a simulated created resource and does not persist test data.

Do not point this sample framework at production systems or private client
applications.

## Requirements

- Node.js 22 or later
- npm

## Installation

```bash
git clone https://github.com/saranreddy54-blip/playwright-typescript-automation-framework.git
cd playwright-typescript-automation-framework
npm ci
npx playwright install chromium
cp .env.example .env
```

The defaults in `.env.example` point to the public demo applications. Change
them only to another approved demo environment. Environment values:

| Variable        | Purpose                       | Default                                |
| --------------- | ----------------------------- | -------------------------------------- |
| `UI_BASE_URL`   | UI demo application base URL  | `https://the-internet.herokuapp.com`   |
| `API_BASE_URL`  | API demo application base URL | `https://jsonplaceholder.typicode.com` |
| `DEMO_USERNAME` | Published demo login username | `tomsmith`                             |
| `DEMO_PASSWORD` | Published demo login password | `SuperSecretPassword!`                 |

Never commit `.env` or use real user credentials.

## Running tests

```bash
npm test                 # Run UI and API tests
npm run test:ui           # Run only browser tests
npm run test:api          # Run only API tests
npm run test:headed       # Run with a visible browser
npm run test:debug         # Open Playwright Inspector
npm run report             # Open the latest HTML report
```

Playwright saves screenshots, traces, and videos for failed tests under
`test-results/`. The HTML report is written to `playwright-report/`. Both
directories are ignored by Git.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run format:check
```

Run `npm run format` to apply Prettier formatting.

## Framework map

| File or directory                                        | Purpose                                                                           |
| -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `playwright.config.ts`                                   | Test discovery, Chromium project, retries, HTML reporting, and failure artifacts. |
| `src/config/env.ts`                                      | Loads and validates environment URLs and provides demo credential defaults.       |
| `src/pages/LoginPage.ts`                                 | Encapsulates login page locators and user actions using the Page Object Model.    |
| `src/fixtures/test.ts`                                   | Extends Playwright tests with a reusable page object and isolated API context.    |
| `src/utils/testData.ts`                                  | Generates unique synthetic API payloads for tests.                                |
| `tests/ui/login.spec.ts`                                 | Positive and negative UI login scenarios.                                         |
| `tests/api/posts.spec.ts`                                | Positive read/create and negative missing-resource API scenarios.                 |
| `eslint.config.mjs`, `.prettierrc.json`, `tsconfig.json` | Linting, formatting, and TypeScript conventions.                                  |
| `.github/workflows/playwright.yml`                       | CI checks, browser test execution, and report/artifact upload.                    |

## Continuous integration

GitHub Actions runs linting, type checking, formatting checks, and the test suite
on pushes and pull requests to `main`. It installs Chromium and uploads the HTML
report and test artifacts even when a test fails.
