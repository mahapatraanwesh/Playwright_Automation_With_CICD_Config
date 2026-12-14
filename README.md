# Playwright + TypeScript Framework

Page Object Model, custom fixtures, data-driven tests, HTML + JSON reports,
GitHub Actions CI, and a daily scheduled run that emails the result.

## Structure
```
.github/workflows/playwright.yml   CI/CD + daily schedule + email
src/
  pages/
    BasePage.ts                    shared base class
    capitals/                      page objects for countries-ofthe-world.com
    playwright-site/               page objects for playwright.dev
    saucedemo/                     LoginPage, InventoryPage, CartPage, CheckoutPage
  data/                            test data per site (saucedemo.data.ts)
  fixtures/test-fixtures.ts        registers every page object as a fixture
  utils/                           env.ts (URLs), pdf.ts (save + read PDFs)
tests/
  capitals/                        specs for the capitals site
  playwright-site/                 specs for playwright.dev
  saucedemo/                       specs for saucedemo.com
scripts/generate-summary.mjs       builds the email body
playwright.config.ts
```

### Adding scenarios for a site (e.g. SauceDemo)
1. Page object: add or extend a class in `src/pages/saucedemo/`.
2. Register it as a fixture in `src/fixtures/test-fixtures.ts` (only for a new class).
3. Test data: add values to `src/data/saucedemo.data.ts`.
4. Spec: create `tests/saucedemo/<scenario>.spec.ts` and import
   `test, expect` from `../../src/fixtures/test-fixtures`.
5. Nothing else. CI runs `npx playwright test`, so new specs are picked up automatically.

New website? Create a folder with the same name under `src/pages`, `tests` (and `src/data` if needed),
and add its URL to `src/utils/env.ts`.

### PDF notes
`page.pdf()` only works in headless **Chromium**, so the SauceDemo PDF test is skipped on Firefox/WebKit.
Generated PDFs are attached to the HTML report and stored under `test-results/`.

## Run locally
```bash
npm install
npx playwright install --with-deps
cp .env.example .env
npm test                 # all tests, all browsers
npm run test:smoke       # only @smoke
npm run test:chromium
npm run test:saucedemo    # SauceDemo flow (Chromium)
npm run test:capitals
npm run report           # open HTML report
```

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial Playwright TS framework"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## Email setup (Gmail)
1. Enable 2-Step Verification on the Gmail account.
2. Create an App Password: https://myaccount.google.com/apppasswords
3. In GitHub: Settings > Secrets and variables > Actions > New repository secret
   - `MAIL_USERNAME` = your Gmail address
   - `MAIL_PASSWORD` = the 16-character app password
   - `MAIL_TO` = recipient(s), comma-separated
4. (Optional) Repo variable `BASE_URL` to override the target site.

The email includes a link to the Actions run; download the full HTML report and
test results from the run's `playwright-report` artifact.

## Schedule
`cron: '30 3 * * *'` = 03:30 UTC = 09:00 AM IST daily. Edit in the workflow file.
GitHub cron uses UTC and may start a few minutes late. Scheduled workflows only
run from the default branch and are paused after 60 days of repo inactivity.
