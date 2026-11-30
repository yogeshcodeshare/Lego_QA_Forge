import { test as base, expect } from '@playwright/test';
import { LegoHomePage, LegoSearchResultsPage } from '../pages';

type Pages = {
  homePage: LegoHomePage;
  searchPage: LegoSearchResultsPage;
};

/**
 * Import `test` and `expect` from here in every spec, not from '@playwright/test',
 * so page objects are injected and cross-cutting setup lives in one place.
 * Add a fixture here for each new page object you create.
 */
export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new LegoHomePage(page));
  },
  searchPage: async ({ page }, use) => {
    await use(new LegoSearchResultsPage(page));
  },
});

export { expect };
