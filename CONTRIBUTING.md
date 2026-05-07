# Contributing to the Playwright TypeScript Framework

Thank you for contributing! This guide helps new team members get the framework set up, run tests, and follow the repository conventions.

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd Framework
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure Playwright browsers are installed:
   ```bash
   npm run postinstall
   ```

## Environment Setup

1. Copy the example env file:
   ```bash
   cp .env.example .env
   ```
   On Windows PowerShell:
   ```powershell
   copy .env.example .env
   ```
2. Update `.env` values as needed:
   ```env
   BASE_URL=https://the-internet.herokuapp.com
   API_BASE_URL=https://jsonplaceholder.typicode.com
   PLAYWRIGHT_REPORT_DIR=playwright-report
   ```

## Running Tests

- Run all tests:
  ```bash
  npm test
  ```
- Run UI tests only:
  ```bash
  npm run test:ui
  ```
- Run API tests only:
  ```bash
  npm run test:api
  ```
- Run a single spec file:
  ```bash
  npx playwright test src/tests/ui/login.spec.ts
  ```
- Run a specific test case by title:
  ```bash
  npx playwright test src/tests/ui/login.spec.ts --grep "Login page should log in successfully"
  ```

## Browser Options

- Headless mode:
  ```bash
  npm run test:headless
  ```
- Headed Chrome:
  ```bash
  npm run test:chrome
  ```
- Other browsers:
  ```bash
  npm run test:chromium
  npm run test:firefox
  npm run test:webkit
  ```

## Report and Debugging

- Open the HTML test report:
  ```bash
  npm run show-report
  ```
- Reports and screenshots are generated in the configured `PLAYWRIGHT_REPORT_DIR`.

## Project Structure

- `src/pages/` — Page Object Model classes
- `src/tests/ui/` — UI test examples
- `src/tests/api/` — API test examples
- `src/utils/` — shared helpers, fixtures, and API client
- `.github/workflows/` — CI/CD pipeline

## Recommended Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/my-new-test
   ```
2. Run relevant tests locally before committing.
3. Keep test names clear and meaningful.
4. Update utilities or page objects only when necessary.

## Notes

- Use exact file paths and `--grep` to run focused tests.
- Keep the environment file secret and do not commit `.env`.
- If you add new helpers or tests, verify with `npm test` before creating a PR.
