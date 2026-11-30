import { test } from '../src/fixtures/test-base';

/*
 * Seed for the Playwright agents (planner / generator / healer).
 * They run this first to get a ready page: home page open, cookie banner dismissed.
 * Keep it small. It is not part of any suite (no tags).
 */
test.describe('Seed', () => {
  test('seed', async ({ homePage }) => {
    await homePage.open();
    await homePage.expectLoaded();
  });
});
