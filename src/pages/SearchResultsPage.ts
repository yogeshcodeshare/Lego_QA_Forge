import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SiteHeader } from '../components';
import { env } from '../config/env';

/** LEGO KSA search results page. Gives tests what is on the page; the checks are in the tests (GAP-14). */
export class SearchResultsPage extends BasePage {
  readonly path = `${env.pagePath}search/`;
  readonly header: SiteHeader;
  readonly heading: Locator;
  readonly resultCount: Locator;
  readonly sortBy: Locator;
  readonly productCards: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    super(page, 'SearchResultsPage');
    const main = page.getByRole('main');
    this.header = new SiteHeader(page, { searchBox: page.getByRole('combobox', { name: /enter keyword or item/i }) });
    this.heading = main.getByRole('heading', { level: 1, name: /search results for/i });
    this.resultCount = main.getByText(/showing \d+ product/i);
    this.sortBy = main.getByRole('combobox', { name: /sort by/i });
    this.productCards = main.getByRole('listitem').filter({ has: page.getByRole('button', { name: /add to cart/i }) });
    this.noResultsMessage = main.getByText(/we could not find anything/i);
  }

  productLink(name: string | RegExp): Locator {
    return this.productCards.getByRole('heading').getByRole('link', { name });
  }

  /** The product names shown, for checks like "every result mentions the keyword". */
  async productNames(): Promise<string[]> {
    return (await this.productCards.getByRole('heading').allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }
}
