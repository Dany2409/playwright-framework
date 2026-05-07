# Playwright TypeScript Automation Framework

A simple and scalable automation framework using Playwright Test Runner with TypeScript, Page Object Model, UI and API test examples.

## Features

- Playwright Test Runner with TypeScript
- Page Object Model (POM) structure
- UI and API sample tests
- Reusable fixtures, utilities, and API client
- Screenshots, videos, retries, parallel execution, and HTML reports
- `.env` support using `dotenv`
- GitHub Actions CI/CD workflow

## Repository structure

- `src/pages/` - page object models
- `src/tests/ui/` - UI test examples
- `src/tests/api/` - API validation examples
- `src/utils/` - shared fixtures, environment loader, and helper utilities
- `.github/workflows/` - CI/CD pipeline

## Setup

1. Clone the repository
2. Copy `.env.example` to `.env`
3. Install dependencies

```bash
npm install
```

4. Run tests

```bash
npm test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Run tests in headless mode explicitly:

```bash
npm run test:headless
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run a specific browser:

```bash
npm run test:chromium
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

Open the HTML report in the browser:

```bash
npm run show-report
```

## Environment variables

Create a `.env` file with the following values:

```env
BASE_URL=https://the-internet.herokuapp.com
API_BASE_URL=https://jsonplaceholder.typicode.com
PLAYWRIGHT_REPORT_DIR=playwright-report
```

## Notes

- The framework is designed to be beginner-friendly and production-ready.
- Playwright will automatically install browser dependencies after `npm install` via the `postinstall` script.
- HTML report output is saved to `playwright-report/`.
- Step-level screenshots are saved to `playwright-report/screenshots/` for each key UI action.
- Screenshots are also attached inside the Playwright HTML report for each step when available.

## GitHub Actions

The CI workflow runs on push and pull request events to `main`, installs dependencies, runs tests, and uploads the report artifact.
