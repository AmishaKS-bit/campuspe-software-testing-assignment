# CampusPe – Automation Testing

Automated test scripts for the **CampusPe Software Testing Internship Assignment**, written with **Playwright and JavaScript**.

- **Application under test:** https://preprod-5927.campuspe.com/ (Pre-Production)
- **Scope:** authorised test accounts and synthetic data only. No real job applications and no real payments are ever submitted.

## 1. Automated Scenarios

| Test ID | Scenario | File |
|---|---|---|
| TC_AUTO_001 | Login with valid credentials | `tests/01-valid-login.spec.js` |
| TC_AUTO_002 | Login with invalid credentials is rejected | `tests/02-invalid-login.spec.js` |
| TC_AUTO_003 | Sign Up form validation (empty and malformed email) | `tests/03-signup-validation.spec.js` |
| TC_AUTO_004 | Jobs page filters (Posted "1 month", Job Type "Part-Time") | `tests/04-jobs-filters.spec.js` |
| TC_AUTO_005 | Profile page navigation and fields | `tests/05-profile-navigation.spec.js` |

Safety notes on what the tests do:

- Sign Up validation submits only **empty or malformed** emails, so no OTP is requested and no account is created.
- The profile test is **read-only**; it never types into or saves profile data.
- TC_AUTO_001, 004 and 005 need an authorised test account and are **skipped automatically** if credentials are not set.

## 2. Prerequisites

- **Node.js 18 or later** (LTS recommended) – https://nodejs.org
- **npm** (installed with Node.js)
- **Visual Studio Code** (optional, any editor works)
- Internet access to the pre-production site
- An **authorised test account** for the login-dependent tests

## 3. Installation

From inside the `04-Automation` folder:

```bash
npm install
npx playwright install chromium
```

## 4. Browser Requirements

- Tests run on **Chromium** (the engine behind Google Chrome), configured in `playwright.config.js`.
- Chromium is downloaded by `npx playwright install chromium`; a separate Chrome install is not required.
- Default viewport: Playwright's *Desktop Chrome* profile.

## 5. Test Credentials

Credentials are read from environment variables and are **never stored in the code**.

Windows PowerShell:

```powershell
$env:TEST_EMAIL="your-authorised-test-email"
$env:TEST_PASSWORD="your-test-password"
```

macOS / Linux:

```bash
export TEST_EMAIL="your-authorised-test-email"
export TEST_PASSWORD="your-test-password"
```

## 6. How to Run the Tests

```bash
npm test                                  # run all tests (headless)
npm run test:headed                       # watch the browser while tests run
npx playwright test tests/02-invalid-login.spec.js   # run a single file
npm run test:list                         # list the tests without running them
npm run test:report                       # open the HTML report
```

## 7. Adjusting Locators

The starter locators were written **without access to the live page DOM**. If a test fails because an element cannot be found, update the matching entry in `utils/selectors.js` (all locators live in this one file). To discover the right locators:

```bash
npx playwright codegen https://preprod-5927.campuspe.com/
```

**Before reporting a failure as a defect, confirm the locator is correct.** A failing test is only an automation-confirmed defect once the locator has been verified against the real page (for example, the 1 month option behaviour in `JOB_BUG_004`).

## 8. Test Results

**Status: not yet executed.** No scenario is marked as passed or failed until the scripts have actually been run. Fill in the table below after execution (and keep `Automation_Execution_Report.xlsx` in sync).

| Test ID | Scenario | Status |
|---|---|---|
| TC_AUTO_001 | Login with valid credentials | Pending |
| TC_AUTO_002 | Login with invalid credentials | Pending |
| TC_AUTO_003 | Sign Up form validation | Pending |
| TC_AUTO_004 | Jobs page filters | Pending |
| TC_AUTO_005 | Profile navigation and fields | Pending |

Evidence produced by a run:

- Console summary from the `list` reporter.
- HTML report in `playwright-report/` (open with `npm run test:report`).
- Screenshots and traces of failed tests in `test-results/`.

Add the report and screenshots to your submission only if they contain no sensitive information.

## 9. Security

- Never commit real credentials, cookies, tokens or `.env` files. `.gitignore` already excludes `node_modules/`, `.env*`, `.auth/`, the HTML report and test-result files.
- Use authorised pre-production test accounts only.
