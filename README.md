# Playwright + TypeScript Framework

Page Object Model, custom fixtures, data-driven tests, HTML + JSON reports,
GitHub Actions CI, and a daily scheduled run that emails the result.

## Structure
```
.github/workflows/playwright.yml   CI/CD + daily schedule + email
src/pages/        Page objects (BasePage, CapitalsPage, PlaywrightHomePage)
src/fixtures/     Custom fixtures injecting page objects
src/utils/        Env/config helpers
tests/            Spec files
scripts/          Email summary generator
playwright.config.ts
```

## Run locally
```bash
npm install
npx playwright install --with-deps
cp .env.example .env
npm test                 # all tests, all browsers
npm run test:smoke       # only @smoke
npm run test:chromium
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

## Schedule
`cron: '30 3 * * *'` = 03:30 UTC = 09:00 AM IST daily. Edit in the workflow file.
GitHub cron uses UTC and may start a few minutes late. Scheduled workflows only
run from the default branch and are paused after 60 days of repo inactivity.
