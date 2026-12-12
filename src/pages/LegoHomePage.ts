import { expect, type Locator, type Page } from '@playwright/test';
import { HomePage } from './HomePage';

/** LEGO-specific home page: extends the template's generic HomePage. */
export class LegoHomePage extends HomePage {

  readonly header: Locator;
  readonly logo: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly signInLink: Locator;
  readonly wishlistLink: Locator;
  readonly languageSwitch: Locator;
  readonly heroShopNow: Locator;
  readonly mainHeading: Locator;
  readonly productCards: Locator;
  /** The search box's suggestion popup (products + "Search for"). It has no ARIA role, hence the class. */
  readonly suggestions: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.getByRole('banner');
    this.logo = this.header.getByRole('link', { name: /store logo/i });
    this.searchBox = page.getByRole('combobox', { name: /enter keyword or item/i });
    this.searchButton = this.header.getByRole('button', { name: /^search$/i });
    this.signInLink = this.header.getByRole('link', { name: /^sign in$/i });
    this.wishlistLink = this.header.getByRole('link', { name: /^wishlist$/i });
    this.languageSwitch = this.header.getByRole('link', { name: 'العربية' });
    this.heroShopNow = page.getByRole('main').getByRole('link', { name: /shop now/i }).first();
    this.mainHeading = page.getByRole('heading', { level: 1 });
    this.suggestions = this.header.locator('.amsearch-result-section');
    this.productCards = page.getByRole('main').getByRole('listitem').filter({ has: page.getByRole('button', { name: /add to cart/i }) });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.logo).toBeVisible();
    await expect(this.searchBox).toBeVisible();
  }

  /**
   * Types the keyword and submits. The site's search script can load after the box is visible,
   * so an early Enter is sometimes ignored. Retry the submit until the page actually navigates
   * (to results, or straight to a product for an exact SKU).
   */
  async search(keyword: string): Promise<void> {
    this.log.info(`search "${keyword}"`);
    const startUrl = this.page.url();
    await expect(async () => {
      await this.searchBox.fill(keyword);
      await this.searchBox.press('Enter');
      await expect(this.page).not.toHaveURL(startUrl, { timeout: 5_000 });
    }).toPass({ timeout: 30_000 });
  }

  /** Type like a person (key by key), so the suggestion popup opens; does not submit. */
  async typeForSuggestions(keyword: string): Promise<void> {
    this.log.info(`type "${keyword}" for suggestions`);
    // focus, not click: promotion pop-ups (e.g. a prize wheel) can cover the header and catch the click.
    await this.searchBox.focus();
    await this.searchBox.pressSequentially(keyword, { delay: 80 });
  }

  /** A product link in the suggestion popup. */
  suggestedProduct(name: RegExp): Locator {
    return this.suggestions.getByRole('link', { name });
  }

  /** Price text of the first product card, e.g. "SAR 159". */
  async firstPriceText(): Promise<string> {
    const card = this.productCards.first();
    await expect(card).toBeVisible();
    const text = (await card.innerText()).replace(/\s+/g, ' ');
    return text.match(/SAR\s?[\d,]+(\.\d+)?/)?.[0] ?? '';
  }
}
