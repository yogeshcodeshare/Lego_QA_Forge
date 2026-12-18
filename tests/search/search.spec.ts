import { test, expect } from '../../src/fixtures/test-base';
import { visualStep } from '../../src/utils/visualStep';
import data from '../../test-data/data.json';

test.describe('Search', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('TC-SEARCH-GEN-001 Search with full product name', { tag: ['@sanity', '@smoke', '@regression', '@search', '@p0'] }, async ({ page, homePage, searchPage }) => {
    // Arrange: home page open (beforeEach); the keyword from test data
    const { keyword, expectedProduct } = data.search.byName;
    // Act
    await visualStep(page, `Search "${keyword}"`, async () => {
      await homePage.search(keyword);
    });
    // Assert
    await visualStep(page, 'Results page lists the product', async () => {
      await expect(searchPage.heading).toContainText(keyword);
      await expect(searchPage.productLink(new RegExp(expectedProduct, 'i')).first()).toBeVisible();
    });
  });

  test('TC-SEARCH-GEN-002 Search with SKU', { tag: ['@sanity', '@regression', '@search', '@p1'] }, async ({ page, homePage }) => {
    // Arrange: home page open (beforeEach); the SKU from test data
    const { sku, expectedProduct } = data.search.bySku;
    // Act
    await visualStep(page, `Search SKU ${sku}`, async () => {
      await homePage.search(sku);
    });
    // Assert: an exact SKU match redirects straight to the product detail page.
    await visualStep(page, 'Product page for the SKU opens', async () => {
      await expect(page).toHaveURL(new RegExp(`-${sku}(/|\\?|$)`));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(new RegExp(expectedProduct, 'i'));
    });
  });

  // Finding F2 (2026-12-10): suggestions showed the product only for some spellings. Re-checked 2026-12-13: all
  // spellings work; this test keeps it that way.
  test('TC-SEARCH-GEN-004 Search suggestions ignore upper and lower case', { tag: ['@regression', '@search', '@p1'] }, async ({ page, homePage }) => {
    // Arrange: home page open (beforeEach); the spellings from test data. Each spelling is one data row.
    const { spellings, expectedProduct } = data.search.suggestions;
    for (const spelling of spellings) {
      await homePage.open(); // a fresh page each time: the popup keeps the last results otherwise
      // Act
      await visualStep(page, `Type "${spelling}"`, async () => {
        await homePage.typeForSuggestions(spelling);
      });
      // Assert
      await visualStep(page, `Suggestions list ${expectedProduct}`, async () => {
        await expect(homePage.suggestedProduct(new RegExp(expectedProduct, 'i')).first()).toBeVisible({ timeout: 15_000 });
      });
    }
  });

  test('TC-SEARCH-GEN-003 No results shows a friendly message', { tag: ['@regression', '@search', '@p2'] }, async ({ page, homePage, searchPage }) => {
    // Arrange: home page open (beforeEach); a keyword with no products
    const { keyword } = data.search.noResults;
    // Act
    await visualStep(page, `Search "${keyword}"`, async () => {
      await homePage.search(keyword);
    });
    // Assert
    await visualStep(page, 'Empty state is shown, no products', async () => {
      await expect(searchPage.noResultsMessage).toBeVisible();
      await expect(searchPage.productCards).toHaveCount(0);
    });
  });
});
