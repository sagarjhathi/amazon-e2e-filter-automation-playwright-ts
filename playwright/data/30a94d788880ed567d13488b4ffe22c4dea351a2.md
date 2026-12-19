# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AmazonAll.spec.ts >> Mobile: verifyingGetItByTomorrowFilterFunctionality 
- Location: tests/AmazonAll.spec.ts:94:6

# Error details

```
Error: Not retried: the first attempt failed on assertions only. First error: Error: 'Get It by Tomorrow': 1 of 16 judged card(s) do not show a date in [Today | 19 Dec | Tomorrow | 20 Dec]:
```

# Test source

```ts
  1   | import { Locator, test, expect, TestInfo, type PlaywrightTestArgs, type PlaywrightTestOptions, type PlaywrightWorkerArgs, type PlaywrightWorkerOptions } from "@playwright/test";
  2   | import { shardTag } from "../utils/ShardGroups";
  3   | import fs from "node:fs";
  4   | import os from "node:os";
  5   | import path from "node:path";
  6   | import ProductListingPage from '../pages/ProductListingPage';
  7   | import AmazonLandingPage from "../pages/AmazonLandingPage";
  8   | import GenericUtility from "../utils/GenericUtility"
  9   | import { displayTypeMatch, rangeMatch } from "../utils/FilterMatcher";
  10  | import BrandFilterFlows from "../flows/BrandFilterFlows"
  11  | import SharedFilterFlows from "../flows/SharedFilterFlows";
  12  | import testData from '../testdata/searchTerms.json';
  13  | import filterCoverage from '../testdata/filterCoverage.json';
  14  | import enabledTests from '../testdata/enabledTests.json';
  15  | import filterHeadings from '../testdata/filterHeadings.json';
  16  | import Logger from "../utils/Logger";
  17  | import { stripVTControlCharacters } from "node:util";
  18  | 
  19  | const log = Logger.for("Test");
  20  | 
  21  | // Product-data assertion failures are not retried: the retry fails at once, so the test is reported as failed. Filter-application assertions can retry once when the flow marks them.
  22  | // A retry runs in a new worker, so the marker file carries assertion-only failures across workers.
  23  | const noRetryMarker = (testInfo: TestInfo): string => path.join(os.tmpdir(), "pw-no-retry", testInfo.testId);
  24  | 
  25  | // A failed expect(...) that is Amazon's answer, and not a timeout inside expect (such as a locator never appearing).
  26  | // (A failed expect with a message reads "Error: <message>", then a line "expect(received)..."; soft and hard look the same.)
  27  | const isAssertionError = (message: string): boolean =>
  28  |   /(^|\n)(Error: )?expect\(/.test(message) && !/[Tt]imeout:? \d+ms|Timed out/.test(message);
  29  | 
  30  | // For "at least one product was read / compared": it throws instead of using expect, so the failure is retried. Nothing read
  31  | // or compared can be a blocked page and not a filter defect, which an expect failure (never retried) would wrongly call one.
  32  | const requireSome = (count: number, message: string): void => {
  33  |   if (count <= 0) {
  34  |     throw new Error(message);
  35  |   }
  36  | };
  37  | 
  38  | // Every test gets its own log (see utils/Logger.ts): it starts empty here and is attached to the test
  39  | // afterwards, so it appears in the Playwright report and the Allure report, also when the test fails or times out.
  40  | // eslint-disable-next-line no-empty-pattern
  41  | test.beforeEach(({}, testInfo) => {
  42  |   Logger.startTest(testInfo.title);
  43  |   log.info(`Started '${testInfo.title}' (project: ${testInfo.project.name}, attempt ${testInfo.retry + 1} of ${testInfo.project.retries + 1}, worker ${testInfo.workerIndex})`);
  44  |   if (testInfo.retry === 0) {
  45  |     fs.rmSync(noRetryMarker(testInfo), { force: true });
  46  |   } else if (fs.existsSync(noRetryMarker(testInfo))) {
  47  |     // Throw, not skip: a skipped retry made a real failure show as "flaky" in Playwright and "skipped" in Allure, and the run went green.
> 48  |     throw new Error(`Not retried: the first attempt failed on assertions only. First error: ${fs.readFileSync(noRetryMarker(testInfo), "utf8")}`);
      |           ^ Error: Not retried: the first attempt failed on assertions only. First error: Error: 'Get It by Tomorrow': 1 of 16 judged card(s) do not show a date in [Today | 19 Dec | Tomorrow | 20 Dec]:
  49  |   }
  50  | });
  51  | 
  52  | // eslint-disable-next-line no-empty-pattern
  53  | test.afterEach(async ({}, testInfo) => {
  54  |   log.info(`Finished '${testInfo.title}': ${testInfo.status} (expected ${testInfo.expectedStatus}) in ${testInfo.duration} ms`);
  55  |   for (const error of testInfo.errors) {
  56  |     log.error(`Failure: ${stripVTControlCharacters(error.message ?? "").split("\n").slice(0, 3).join(" | ")}`);
  57  |   }
  58  |   const messages: string[] = testInfo.errors.map((error) => stripVTControlCharacters(error.message ?? ""));
  59  |   const hasRetryableFailure: boolean = testInfo.annotations.some((annotation) => annotation.type === "retryable-filter-application");
  60  |   const onlyAssertionFailures: boolean = messages.length > 0 && messages.every(isAssertionError);
  61  | 
  62  |   // A flow-marked filter-application failure keeps its retry even when other assertions failed with it: "at least one
  63  |   // product was validated" and "compared" fail only because the filter was never applied, so they say nothing about the data.
  64  |   if (testInfo.status === "failed" && onlyAssertionFailures && !hasRetryableFailure) {
  65  |     log.info("Failed on assertions only: the retry will stop at once with 'Not retried'");
  66  |     fs.mkdirSync(path.dirname(noRetryMarker(testInfo)), { recursive: true });
  67  |     fs.writeFileSync(noRetryMarker(testInfo), messages[0].split("\n")[0].slice(0, 300));
  68  |   }
  69  |   await Logger.attachTo(testInfo);
  70  | });
  71  | 
  72  | // A test only runs if it is switched on in testdata/enabledTests.json ("main") and the search term is listed
  73  | // for its filter in testdata/filterCoverage.json.
  74  | const appliesTo = (filter: string, searchTerm: string): boolean =>
  75  |   (enabledTests.main as Record<string, boolean>)[filter] !== false &&
  76  |   ((filterCoverage as Record<string, string[]>)[filter]?.includes(searchTerm) ?? false);
  77  | 
  78  | // The heading Amazon uses for a filter can differ per product (laptops show "HDD Size" where phones show "Storage Capacity").
  79  | // testdata/filterHeadings.json lists only those differences; any other filter uses its own name.
  80  | const headingFor = (filter: string, searchTerm: string): string =>
  81  |   (filterHeadings as Record<string, Record<string, string>>)[filter]?.[searchTerm] ?? filter;
  82  | 
  83  | // The Delivery Day tests: one filter option each. The name is the test's name in the report; the option is the link text on the page.
  84  | const deliveryDayTests: { option: string; name: string }[] = [
  85  |   { option: "Get It by Tomorrow", name: "verifyingGetItByTomorrowFilterFunctionality" },
  86  |   { option: "Get It in 2 Days", name: "verifyingGetItIn2DaysFilterFunctionality" },
  87  |   { option: "Get It Today", name: "verifyingGetItTodayFilterFunctionality" },
  88  | ];
  89  | 
  90  | // Every test below runs once for each search term in testdata/searchTerms.json (add or remove terms there).
  91  | // Registers a test with its shard tag (utils/ShardGroups.ts): a CI shard runs the tests tagged with its number. It is defined here, not in
  92  | // utils, so the reports show this file as the place of each test.
  93  | const sharded = (title: string, body: (args: PlaywrightTestArgs & PlaywrightTestOptions & PlaywrightWorkerArgs & PlaywrightWorkerOptions, testInfo: TestInfo) => Promise<void> | void): void => {
  94  | 	test(title, { tag: shardTag("main", title) }, body);
  95  | };
  96  | 
  97  | for (const searchTerm of testData.searchTerms) {
  98  | 
  99  | if (appliesTo("brands", searchTerm)) sharded(`${searchTerm}: Verifying brands filter application`, async ({ page }, testInfo) => {
  100 | 
  101 | 
  102 | 
  103 |   const landingPage = new AmazonLandingPage(page);
  104 |   const productPage = new ProductListingPage(page);
  105 |   const genericUtility = new GenericUtility(page,testInfo);
  106 |   const brandFilterFlows = new BrandFilterFlows(page,testInfo);
  107 | 
  108 |   const testName: string = testInfo.title;
  109 |   
  110 |   log.info("Opening the Amazon landing page");
  111 |   await landingPage.openingLandingPage();
  112 |   await genericUtility.clearBlockers();
  113 |   log.info(`Searching for '${searchTerm}'`);
  114 |   await landingPage.givingInputWithinSearchBar(searchTerm);
  115 |   await landingPage.clickingOnSubmitSearchButton();
  116 |   
  117 |  
  118 | 
  119 |   await genericUtility.clearBlockers();
  120 |   log.info("Search submitted; checking that the Brands filter is in the left navigation");
  121 |   await genericUtility.requireFilter("brands");
  122 | 
  123 |   const filterOptions: Locator[] = (await productPage.listBrandsOptionsByNew.all());
  124 |   console.log(`The filteroptions count is ${filterOptions.length}`);
  125 |   log.info(`Brands list: ${filterOptions.length} option(s) found with the new layout locator; ${filterOptions.length === 0 ? "using the old layout locator" : "using the new layout locator"}`);
  126 |   let allResults: Map<string, string | number | boolean | string[] | null>[];
  127 | 
  128 |   if (filterOptions.length == 0) {
  129 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByOld, "brandsold");
  130 |   } else {
  131 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByNew, "brands");
  132 |   }
  133 | 
  134 |   log.info(`Checking the results: ${allResults.length} brand(s) validated, ${brandFilterFlows.notAppliedOptions.length} not applied`);
  135 |   // Filter applied + list has data: every brand option needs a result, and at least one must exist.
  136 |   expect.soft(brandFilterFlows.notAppliedOptions.length, `Every brand option was applied (not applied: ${brandFilterFlows.notAppliedOptions.join('; ') || 'none'})`).toBe(0);
  137 |   requireSome(allResults.length, 'At least one brand was validated (the brand list was not empty)');
  138 | 
  139 |   for (const result of allResults) {
  140 |     const isValid: boolean = result.get('isValid') as boolean;
  141 |     const brand: string = result.get("brand") as string;
  142 |     const mismatches: string[] = result.get("mismatches") as string[];
  143 | 
  144 |     if (!isValid) {
  145 |       console.error(`[${testName}] Brand validation failed for '${brand}'. ${mismatches.length} mismatches found.`);
  146 |       // One failure per brand; the message shows how many titles are wrong and the first one.
  147 |       expect.soft(mismatches.length, `Brand '${brand}': ${mismatches.length} title(s) without the brand. First: ${mismatches[0].slice(0, 400)}`).toBe(0);
  148 |     } else {
```