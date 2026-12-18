# Agent guide: LEGO KSA test project

This is the **LEGO KSA project repo**, created from the QA Forge standard template (`QA_Forge_Std_Template`). Project tests and test cases belong here. Framework improvements belong in the template repo first.

Rules for Claude Code, the Playwright agents (`.claude/agents/playwright-test-*`), and any other AI writing tests here.

## Every automated test must
1. Live in `tests/<page>/<page>.spec.ts` (or `tests/<page>/<feature>.spec.ts`).
2. Import `test` / `expect` from `src/fixtures/test-base`, **not** from `@playwright/test`.
3. Have a title starting with its id: `'TC-<PAGE>-<FEATURE>-<NNN> <title>'` (e.g. `TC-HOME-SEARCH-003`; GEN when there is no feature). Older ids `TC-<PAGE>-<NNN>` stay valid; a renamed case keeps its old id in `legacyId`.
4. Carry tags: suite tags (`@sanity` / `@smoke` / `@regression`), `@<page>`, `@<feature>`, `@<p0|p1|p2>`.
5. Have a matching `testcases/<page>/TC-<PAGE>-<FEATURE>-<NNN>.json` that follows `testcases/testcase.schema.json`, with `automation: "automated"` and `spec` pointing at the file.
6. Wrap user-visible steps in `visualStep(page, '<step>', async () => { … })` for per-step screenshots.
7. Follow **AAA**: one `// Arrange` section (open the page, data, sign-in), one `// Act` section (the user actions), one `// Assert` section (the checks), each step in `visualStep`. No going back and forth between Act and Assert.

## Locators
- Use `getByRole` → `getByLabel` → `getByText` → `getByTestId`. Use CSS/XPath only when nothing else works.
- Put locators in page objects (`src/pages/*Page.ts`, extending `BasePage`). Don't scatter them in specs.
- Never use `waitForTimeout`, `force: true`, or `test.only` (lint fails).

## Data and secrets
- Put test data in `test-data/data.json` and settings in `src/config/env.ts` (from `.env`).
- Never commit `.env`, real passwords, tokens, OTPs, or personal data.
- Never automate a real payment or real order on production. Stop before "Place Order".
- A test that needs a signed-in user gets the `@auth` tag (it then starts signed in). Never log in inside the test, and never hard-code an account.

## Before you finish
Run `npm run verify` (typecheck + lint + test-case links) and the tests you touched. Both must pass.

## Playwright agents (planner → generator → healer)
- **Planner:** explores the app from `tests/seed.spec.ts` and writes a Markdown plan into `specs/`. Ask it to also list the test-case ids and tags it intends to use.
- **Generator:** turns a plan item into a spec. Afterwards, apply rules 2–6 above (fixtures import, id title, tags, test-case JSON, visualStep).
- **Healer:** fixes failing tests. Fix locators in the page object, not in the spec. Don't weaken assertions to make a test pass. If the site is really broken, leave the test failing and report it.
