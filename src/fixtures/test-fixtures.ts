import { test as base } from '@playwright/test';
import { CapitalsPage } from '../pages/CapitalsPage';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';

type Fixtures = {
  capitalsPage: CapitalsPage;
  homePage: PlaywrightHomePage;
};

export const test = base.extend<Fixtures>({
  capitalsPage: async ({ page }, use) => {
    await use(new CapitalsPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new PlaywrightHomePage(page));
  },
});

export { expect } from '@playwright/test';
