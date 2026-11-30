# specs/

Test plans written by the **Playwright planner agent** (`.claude/agents/playwright-test-planner.md`) go here as Markdown.

Flow: planner writes `specs/<area>-plan.md` → generator turns each scenario into `tests/<page>/*.spec.ts` → healer fixes failures.

See `CLAUDE.md` for the conventions every generated test must follow.
