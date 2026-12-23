# CLAUDE.md: read this first in every session

Stable facts and rules only. Numbers that change (test counts, run results, branches, installed versions) live in `docs/STATUS.md`, so this file does not go stale. Anything not read from a file or run is marked UNVERIFIED.

## 0. Start of session

1. Read this file, then `docs/HANDOFF.md`, then `docs/STATUS.md`, then the titles of `docs/LESSONS.md`. Read `docs/DECISIONS.md` before changing how something works. The skill `session-start` does this and gives a brief.
2. Run `git status -sb` and `git log --oneline -5`. **Git wins.** If HANDOFF or STATUS disagrees with git (the hash in "Verified at" differs from `git log -1`), reconcile the notes first. Never trust a status snapshot given at the start of a chat (LESSONS L22).
3. `docs/` and `.claude/` are git-ignored on purpose (owner decision, D22). They exist on the owner's machine, not in a fresh clone. If `docs/HANDOFF.md` or `docs/STATUS.md` is missing, say so and ask. Do not invent history.

## 1. Purpose

End-to-end tests for the product filters on Amazon India (amazon.in), with Playwright and TypeScript. They search a term, apply filter options from the left navigation, and check that the products match. They run against the live site, locally or on GitHub Actions, and publish reports to GitHub Pages.

- **For:** the owner (GitHub `sagarjhathi`), as a learning project. **Educational only**: not a product, not commercial, not for building datasets, unofficial and not affiliated with Amazon (README disclaimer).
- **End goal:** a small, readable, trustworthy suite that validates a filter **only where the page gives exact, machine-readable truth** (numbers, labels, ASINs, the applied-state link), in a page-object / flow style the owner can explain line by line.
- **Twin:** the same work in Java (Selenium + TestNG) at `C:\Sagar\amazon-filter-e2e-automation` (GitHub `sagarjhathi/amazon-filter-e2e-automation-selenium-java`). Separate repo, kept in step by hand. Never edit it from here.

## 2. Tech stack (Source: `package.json`, `.github/workflows/*.yml`)

| Part | Value | Source |
|---|---|---|
| Runtime | Node.js, CommonJS | `package.json` `"type": "commonjs"` |
| Tests | `@playwright/test` ^1.63.0 | `package.json` |
| Language | TypeScript: `tsc` from `@typescript/native` ^7.0.2; `typescript` is an alias of `@typescript/typescript6` so typescript-eslint works | `package.json` |
| Lint | ESLint ^10.12.0, `typescript-eslint` ^8.71.1 | `package.json` |
| Reports | Playwright HTML and blob; `allure-playwright` ^3.13.0, `allure-commandline` ^2.46.1 | `package.json` |
| Logging | `winston` ^3.19.0 via `utils/Logger.ts` | `package.json` |
| Browser | Chromium by default; `BROWSERS` env picks others | `playwright.config.ts` |
| CI | GitHub Actions, `ubuntu-latest`, 4 shards; reports on the `gh-pages` branch | `.github/workflows/` |

Installed versions and the CI Node version: see `docs/STATUS.md`.

## 3. Folder map

```
.github/workflows/main-suite.yml   CI, main suite
.github/workflows/card-checks.yml  CI, card suite (publishes to card-checks/ only)
.github/pages/index.html           landing page template shared by both workflows
flows/      multi-step journeys across pages and tabs; return plain results
pages/      locators and single-page actions (AmazonLandingPage, ProductListingPage)
tests/      AmazonAll.spec.ts (main suite), CardFilterChecks.spec.ts (card suite)
tests-unit/ unit tests of the rule code and the test data (no browser, no Amazon)
testdata/   searchTerms.json, filterCoverage.json, filterHeadings.json, enabledTests.json (on/off per kind of test), ignoredOptions.json (filter options a check does not judge, each with its reason), shardEstimates.json (seconds per test, used to group the CI shards)
utils/      CardChecks (card rules, verdicts, aliases), ShardGroups (which CI shard runs which test), IgnoreList (reads ignoredOptions.json), FilterMatcher, GenericUtility, CaptchaHandler, RunConfig, Logger, TestHooks
playwright.config.ts               main config (ignores the card spec)
playwright.card-checks.config.ts   card config, built on the main one
playwright.unit.config.ts          unit test config (no browser); script `npm run test:unit`
eslint.config.mjs, tsconfig.json, package.json
```

Local-only and git-ignored: `docs/` (notes), `.claude/` (skills, agents, settings), `collected/` (JSON the card tests read), report folders, `node_modules/`.

## 4. Commands (status as last checked; dates in `docs/STATUS.md`)

| Purpose | Command | Status |
|---|---|---|
| Type check | `npm run typecheck` | verified, passes |
| Lint (what CI runs) | `npm run lint` | verified, passes |
| List main suite | `npx playwright test --list` | verified |
| List card suite | `npx playwright test -c playwright.card-checks.config.ts --list` | verified |
| Unit tests (offline) | `npm run test:unit` | verified, passes; not run on CI (owner decision) |
| One card test (**live**) | `npx playwright test -c playwright.card-checks.config.ts -g "Mobile: Discount"` | verified once earlier; needs approval |
| One main test (**live**) | `npx playwright test -g "Mobile: verifyingBatteryFiltersFunctionality"` | UNVERIFIED; needs approval |
| Whole suites (**live**) | `npm test`, `npm run test:card-checks` | belong on CI; needs approval |
| Install | `npm ci`, `npx playwright install chromium` | UNVERIFIED here; needs approval |
| Reports | `npm run report`; `npm run allure:generate` then `allure:open` | UNVERIFIED (Allure CLI needs Java) |
| Auto-fix lint | `npm run lint:fix` | UNVERIFIED |

No build step: Playwright runs the TypeScript directly; `tsc` only checks (`noEmit`). `-g` takes part of a test title.

Test titles: main `<Term>: <name>`; card `<Term>: <Filter> filter, checked on the cards` (or `... on the product pages`), plus the Price, discount/MRP and rating checks.

Optional env vars: `SLOWMO` (ms pause per action), `PW_WORKERS`, `BROWSERS`, `IS_CRON=true`, `FILTER_OPTIONS`, `PRODUCTS`, `DISCOUNT_CARDS`, `BADGE_PRODUCTS`, `RATING_PRODUCTS`, `COLLECT_DIR`, `LOG_TO_CONSOLE`, `CI=true`. Meaning: `playwright.config.ts`, `utils/RunConfig.ts`, README.

## 5. Conventions found in the code

- **Layers:** tests say what is verified; flows run journeys and return plain results; pages hold locators and single-page actions; utils hold helpers and judgement. Each layer calls only the layer below. Tests assert with `expect.soft`.
- **Naming:** PascalCase class files; specs end `.spec.ts`; flows end `Flows`; JSON test data is camelCase. Brand aliases and rules live in `utils/CardChecks.ts`, not in specs.
- **Style:** no formatter. Match the file: older files use 2 spaces and single quotes, newer (card suite) tabs and double quotes. Comments are plain sentences saying why.
- **Test patterns:** a kind of test can be switched off in `testdata/enabledTests.json` (not registered, so not a skip; a missing name counts as on). A filter not offered, or a page blocked by Amazon, is a **skip with a reason**. The card suite judges each item `fits`, `does not fit` or `no value`, strict by default (every judged item must fit; the share per check is an env setting, see the header of `utils/CardChecks.ts`); Price and Discount count a card that shows nothing as `does not fit`; the self-check lists such a card as `no value` (D38, changed 2026-12-21); nothing judgeable fails the check (`CARD_NOTHING_JUDGED=inconclusive` changes that). Every test has its own log attached as `test-log`. Main suite retries once on infrastructure failures only; card suite never retries.
- **Git:** short, lower-case commit messages. `gh-pages` holds published reports only: never work on it.
- **CI:** both workflows run typecheck + lint, then 4 shards, then merge reports and publish (not on pull requests), then Discord messages. Each has its own publish lock, and the `gh-pages` push is retried (`--force-with-lease`). Triggers: see the workflow files.

## 6. Rules for agents

1. Start each session by reading CLAUDE.md, then `docs/HANDOFF.md`, then `docs/STATUS.md`, and compare with `git status` and `git log`. Never trust a status snapshot, or the handoff, when git disagrees.
2. Never guess. Search, run, or ask.
3. Run the cheap checks (typecheck, lint, `--list`) before claiming something works, and report real output (passed / failed / skipped counts). Anything that touches amazon.in, a real account, money or production: ask first, **one case only**.
4. Focused changes only. No reformatting, no side refactors, no dependency, config, CI or workflow edits as a side effect.
5. Ask before deleting, changing configs or workflows, publishing, force-pushing, or anything hard to reverse or outward-facing. Approval for one thing does not extend to the next.
6. The owner makes every commit and push. The agent never runs `git commit` or `git push` (settings deny them).
7. **Never add `Co-Authored-By` or "generated by Claude" lines** anywhere: commits, code, docs, PR text. This overrides any tool default.
8. Do not name a cause you did not see; say UNVERIFIED or "likely", and say what you could not read (GitHub job logs need a login).
9. Deferred work goes in the `docs/STATUS.md` backlog as `B-n | date | item | status`, in the same turn. IDs are never reused.
10. Checkpoint as you go: record findings, decisions and deferred work in `docs/` in the same turn (skill `handoff`), not at the end.
11. No secrets, tokens or webhook URLs in any file or log. Never read `.env` or key files.
12. A skip is not a pass; a green CI run is not proof of testing. Report passed / failed / skipped / broken counts and skip reasons (skill `assess-ci-run`).
13. The Java twin is never edited from here. Write a prompt for its own session in Java terms (skill `port-to-java-prompt`); never call Java files by TS names or assume a Java file exists.
14. Verify version-sensitive facts (Playwright, Allure, GitHub Actions, TypeScript 7) against official docs, or mark them UNVERIFIED.

## 7. Do-not list

- **Never build or tune anything to evade Amazon's bot detection.** The code clicks "Continue shopping", reloads a 503 page, and otherwise skips with "Blocked by Amazon". No stealth settings, user-agent or fingerprint changes, proxies, challenge solving or human-like input tricks. The `--disable-blink-features=AutomationControlled` launch argument was removed (D37): do not add it back or any other launch argument of that kind.
- **No test loops, big parallel batches, or data collection.** One live test at a time unless asked. Keep slow motion on. The README asks for sparing use.
- Do not count a skip as a pass, or report a green workflow without its skipped count.
- Do not compare the card list before and after a click to decide a filter was applied. The group's "Clear" link is the signal (D6).
- Do not use `outputFolder` for `allure-playwright`; it is ignored. Use `resultsDir`.
- Do not publish to `gh-pages` by hand. Do not let a branch with an old `.github/pages/index.html` publish: both workflows copy that one file and the last publisher wins.
- Do not leave "TEMPORARY" branch triggers or temp config files in a workflow or on `master`.
- Do not make the Mobile Discount threshold depend on the option level (D8).
- Do not put secrets or the webhook URL in any file or log. The Discord webhook is the GitHub secret `AMAZON_PLAYWRIGHT`.
- Do not write `${{ github.* }}` inside a workflow `run:` script; pass it through `env:`.
- Do not let the README drift: when test counts, workflows, triggers, the Pages layout or the URL change, update it in the same session.
- A tracked file stays tracked after `.gitignore` is edited. Check with `git ls-files <path>` and `git check-ignore -v <path>` (L24).
- Never `git push --force`, `git reset --hard` or delete branches unless asked.
- Never run two builds or test runs at once that share an output folder (`test-results/`, `playwright-report*/`, `allure-results*/`, `collected/`).

## 8. Glossary

| Term | Meaning |
|---|---|
| Main suite | `tests/AmazonAll.spec.ts`: apply a filter and check product details; workflow `main-suite.yml` |
| Card checks | `tests/CardFilterChecks.spec.ts`: filters judged on product cards and pages; workflow `card-checks.yml` |
| Card | one product tile on the results page (`Card` type in `pages/ProductListingPage.ts`) |
| Option | one value of a filter ("4 Stars & Up", "Samsung") |
| Filter group | one block of the left navigation, with a "Clear" link once an option is applied |
| "Clear" signal | the group's "Clear" link: shown means applied, gone means cleared |
| Verdict | `fits`, `does not fit` or `no value` for one item; `no value` is listed, not judged |
| Threshold | share of judged items that must fit for a check to pass (`cardRules`) |
| Alias | another name a brand carries in titles (iPhone for Apple), in `brandAliases` |
| Ignore list | `testdata/ignoredOptions.json`: options a check does not apply or judge (Brands, Seller, Display Type, other card filters); each has a reason and shows in the test log and as an `ignored-option` annotation; `IGNORE_LIST=off` ignores it |
| Shard | one of 4 parallel CI jobs; each runs the tests tagged `@shardN` (`--grep`), grouped by estimated run time in `utils/ShardGroups.ts` |
| Blocked by Amazon | skip reason when a 503 or "Continue shopping" page stays after the reloads |
| Collected | JSON written by `saveCollected` to `collected/` before any check |
| CHECK line | a log line stating a result in numbers |
| Landing page | `.github/pages/index.html`, the root `index.html` on `gh-pages` |
| run-info | `run-info.txt` files the landing page reads for the "Run #N" line |
| Hub | the Pages site root |
| Cron run | the scheduled main-suite run, covering all products (`IS_CRON`) |

## 9. Pointers

- `docs/HANDOFF.md` (live state, short), `docs/STATUS.md` (counts, issues, backlog), `docs/LESSONS.md`, `docs/DECISIONS.md`, `docs/HISTORY.md` (archive, not read at start), `docs/README.md` (read order).
- Skills (`.claude/skills/`): `session-start`, `handoff`, `assess-ci-run`, `merge-readiness`, `port-to-java-prompt`.
- Agents (`.claude/agents/`): `code-reviewer` (read-only), `test-runner` (safe checks; one named live test when approved).
- Settings: `.claude/settings.json`.
- External: https://playwright.dev/docs/intro, https://docs.github.com/actions, https://allurereport.org/docs/playwright/.
