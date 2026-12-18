# LEGO KSA: QA Forge test project

Playwright test suite for **https://lego.saudiblocks.com/saudi-en/** (LEGO Certified Store, Saudi Arabia).

Created from the QA Forge standard template: [QA_Forge_Std_Template](https://github.com/yogeshcodeshare/QA_Forge_Std_Template). Framework docs, the test-case standard and all commands are described there and in [TEMPLATE_USAGE.md](TEMPLATE_USAGE.md).

## Run

```bash
npm ci
npx playwright install chromium
npm test                   # everything
npm run test:sanity        # sanity suite
npm run suite -- home-page # any suite from suites.json
npm run report             # HTML report with step screenshots
npm run report:allure      # Allure report of the last run (one HTML file); report:allure:pdf adds a PDF
npm run aaa                # tests not laid out as Arrange / Act / Assert (also in npm run verify)
```

Settings come from `qa-forge.project.json`. Override with `.env` (e.g. `BASE_URL` for staging).

## Coverage

| Page | Test cases | Automated | Manual |
|---|---|---|---|
| Home | TC-HOME-001 … 006 | 6 | – |
| Search | TC-SEARCH-001 … 003 | 3 | – |
| Checkout | TC-CHECKOUT-001 (Click & Collect + OTP) | – | 1 |
| **Total** | **10** | **9** | **1** |

Next pages to add, from the sanity checklist (~95 cases): PLP, PDP, Cart, Login/Registration, Wishlist, Checkout.

## Known findings

| Date | Finding | Test |
|---|---|---|
| 2026-11-30 | Arabic store serves `<html lang="en">`; should be `lang="ar"` (screen readers, SEO) | TC-HOME-005 (recorded as an annotation, doesn't fail the run) |
| 2026-11-30 | **Home banner 1 may not match its link**: the image file is `HB-Super-Summer-Sale-Website-Desktop.jpg`, but its "Shop now" opens **Brick Friday** (`/lego-brick-friday`). Confirm the artwork and the link belong to the same campaign. | Found while exploring the home banners (no automated test yet) |
| 2026-11-30 | **All 4 home banner images have alt="Desktop banner"**: screen readers can't tell the banners apart (accessibility) | Found while exploring the home banners (no automated test yet) |

Home banners checked on 2026-11-30 (4 banners, 6 buttons). The other 5 buttons land on a page that matches the banner:

| Banner | Button | Lands on |
|---|---|---|
| "Gifts that always click" | Adults gifts | category ADULTS GIFTS (204 products) |
| "Gifts that always click" | Kids gifts | category KIDS GIFTS (414) |
| "Pre-order now, legendary power" (Shenron) | Shop now | product page *Dragon Ball: Shenron & Goku* |
| "Pre-order now, legendary power" | Shop all new | category NEW (220) |
| "Catch them before they're gone" | Shop now | category RETIRING SOON (420) |

## Behaviour notes
- An exact SKU search (e.g. `72046`) redirects straight to the product page.
- Cookie banner: tests choose **Accept Necessary Cookies**.
- Click & Collect stays manual until a fixed test OTP is available on staging. Never place a real order on production.

## Template updates
```bash
git fetch template
git merge template/main
```
(the `template` remote points to QA_Forge_Std_Template)
