import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages';

type Pages = {
  homePage: HomePage;
};

/**
 * Import `test` and `expect` from here in every spec, not from '@playwright/test',
 * so page objects are injected and cross-cutting setup lives in one place.
 * Add a fixture here for each new page object you create.
 */
export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect };
