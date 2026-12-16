# recently-view-recommended test plan

## Application Overview

The recently-viewed feature tracks products opened by the user across the website (from categories, home page, or recommendations) and displays them in a recently viewed section on product detail pages. The system should correctly update and show these previously visited items in sequence as the user navigates through different pages.

Start: https://lego.saudiblocks.com/saudi-en/. Written by QA Forge from a recorded walkthrough; approved by the tester.

## Test Scenarios

### 1. recently-view-recommended

**Seed:** `tests/seed.spec.ts`

#### 1.1 TC-PDP-RECENTLYVIEW-001 Recently Viewed Section Displays Previously Opened Products

**Scenario:** Verify that when a user opens products from different navigation paths, those products appear in the recently viewed section on product detail pages.  
**Priority:** p0 · **Suites:** smoke, regression · **Covers:** R1, R2

**Steps:**
1. Open the home page
2. Click on Doctor Doom Bust product link
3. Verify landing on product detail page

**Expected Results:**
- The recently viewed section displays the products previously opened by the user in the correct sequence.

#### 1.2 TC-PDP-RECENTLYVIEW-002 Recently Viewed Section Deduplicates Repeated Product Views

**Scenario:** Verify that opening the same product multiple times does not create duplicate entries in the recently viewed section.  
**Priority:** p1 · **Suites:** regression · **Covers:** R1

**Steps:**
1. Open the home page
2. Open Doctor Doom Bust product
3. Return to home page
4. Open Doctor Doom Bust product a second time

**Expected Results:**
- The recently viewed section contains no duplicate entries for the same product.

#### 1.3 TC-PDP-RECENTLYVIEW-003 Recently Viewed Section Maximum Item Limit

**Scenario:** Verify the maximum capacity of items stored and displayed in the recently viewed section.  
**Priority:** p2 · **Suites:** regression · **Covers:** R1, R2 · **Manual** (a person checks this)

**Steps:**
1. Open 10 different product detail pages sequentially across the site
2. Open an 11th product detail page
3. Scroll down to the recently viewed section and verify the maximum item count and sorting

**Expected Results:**
- The recently viewed section holds up to the maximum expected limit of items without breaking layout.
