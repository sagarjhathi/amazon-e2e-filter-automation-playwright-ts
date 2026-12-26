# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AmazonAll.spec.ts >> Laptop: verifyingGetItTodayFilterFunctionality 
- Location: tests/AmazonAll.spec.ts:95:6

# Error details

```
Error: Not retried: the first attempt failed on assertions only. First error: Error: 'Get It Today': 2 of 16 judged card(s) do not show a date in [Today | 26 Dec]:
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
  10  | import { ignoredFor } from "../utils/IgnoreList";
  11  | import BrandFilterFlows from "../flows/BrandFilterFlows"
  12  | import SharedFilterFlows from "../flows/SharedFilterFlows";
  13  | import testData from '../testdata/searchTerms.json';
  14  | import filterCoverage from '../testdata/filterCoverage.json';
  15  | import enabledTests from '../testdata/enabledTests.json';
  16  | import filterHeadings from '../testdata/filterHeadings.json';
  17  | import Logger from "../utils/Logger";
  18  | import { stripVTControlCharacters } from "node:util";
  19  | 
  20  | const log = Logger.for("Test");
  21  | 
  22  | // Product-data assertion failures are not retried: the retry fails at once, so the test is reported as failed. Filter-application assertions can retry once when the flow marks them.
  23  | // A retry runs in a new worker, so the marker file carries assertion-only failures across workers.
  24  | const noRetryMarker = (testInfo: TestInfo): string => path.join(os.tmpdir(), "pw-no-retry", testInfo.testId);
  25  | 
  26  | // A failed expect(...) that is Amazon's answer, and not a timeout inside expect (such as a locator never appearing).
  27  | // (A failed expect with a message reads "Error: <message>", then a line "expect(received)..."; soft and hard look the same.)
  28  | const isAssertionError = (message: string): boolean =>
  29  |   /(^|\n)(Error: )?expect\(/.test(message) && !/[Tt]imeout:? \d+ms|Timed out/.test(message);
  30  | 
  31  | // For "at least one product was read / compared": it throws instead of using expect, so the failure is retried. Nothing read
  32  | // or compared can be a blocked page and not a filter defect, which an expect failure (never retried) would wrongly call one.
  33  | const requireSome = (count: number, message: string): void => {
  34  |   if (count <= 0) {
  35  |     throw new Error(message);
  36  |   }
  37  | };
  38  | 
  39  | // Every test gets its own log (see utils/Logger.ts): it starts empty here and is attached to the test
  40  | // afterwards, so it appears in the Playwright report and the Allure report, also when the test fails or times out.
  41  | // eslint-disable-next-line no-empty-pattern
  42  | test.beforeEach(({}, testInfo) => {
  43  |   Logger.startTest(testInfo.title);
  44  |   log.info(`Started '${testInfo.title}' (project: ${testInfo.project.name}, attempt ${testInfo.retry + 1} of ${testInfo.project.retries + 1}, worker ${testInfo.workerIndex})`);
  45  |   if (testInfo.retry === 0) {
  46  |     fs.rmSync(noRetryMarker(testInfo), { force: true });
  47  |   } else if (fs.existsSync(noRetryMarker(testInfo))) {
  48  |     // Throw, not skip: a skipped retry made a real failure show as "flaky" in Playwright and "skipped" in Allure, and the run went green.
> 49  |     throw new Error(`Not retried: the first attempt failed on assertions only. First error: ${fs.readFileSync(noRetryMarker(testInfo), "utf8")}`);
      |           ^ Error: Not retried: the first attempt failed on assertions only. First error: Error: 'Get It Today': 2 of 16 judged card(s) do not show a date in [Today | 26 Dec]:
  50  |   }
  51  | });
  52  | 
  53  | // eslint-disable-next-line no-empty-pattern
  54  | test.afterEach(async ({}, testInfo) => {
  55  |   log.info(`Finished '${testInfo.title}': ${testInfo.status} (expected ${testInfo.expectedStatus}) in ${testInfo.duration} ms`);
  56  |   for (const error of testInfo.errors) {
  57  |     log.error(`Failure: ${stripVTControlCharacters(error.message ?? "").split("\n").slice(0, 3).join(" | ")}`);
  58  |   }
  59  |   const messages: string[] = testInfo.errors.map((error) => stripVTControlCharacters(error.message ?? ""));
  60  |   const hasRetryableFailure: boolean = testInfo.annotations.some((annotation) => annotation.type === "retryable-filter-application");
  61  |   const onlyAssertionFailures: boolean = messages.length > 0 && messages.every(isAssertionError);
  62  | 
  63  |   // A flow-marked filter-application failure keeps its retry even when other assertions failed with it: "at least one
  64  |   // product was validated" and "compared" fail only because the filter was never applied, so they say nothing about the data.
  65  |   if (testInfo.status === "failed" && onlyAssertionFailures && !hasRetryableFailure) {
  66  |     log.info("Failed on assertions only: the retry will stop at once with 'Not retried'");
  67  |     fs.mkdirSync(path.dirname(noRetryMarker(testInfo)), { recursive: true });
  68  |     fs.writeFileSync(noRetryMarker(testInfo), messages[0].split("\n")[0].slice(0, 300));
  69  |   }
  70  |   await Logger.attachTo(testInfo);
  71  | });
  72  | 
  73  | // A test only runs if it is switched on in testdata/enabledTests.json ("main") and the search term is listed
  74  | // for its filter in testdata/filterCoverage.json.
  75  | const appliesTo = (filter: string, searchTerm: string): boolean =>
  76  |   (enabledTests.main as Record<string, boolean>)[filter] !== false &&
  77  |   ((filterCoverage as Record<string, string[]>)[filter]?.includes(searchTerm) ?? false);
  78  | 
  79  | // The heading Amazon uses for a filter can differ per product (laptops show "HDD Size" where phones show "Storage Capacity").
  80  | // testdata/filterHeadings.json lists only those differences; any other filter uses its own name.
  81  | const headingFor = (filter: string, searchTerm: string): string =>
  82  |   (filterHeadings as Record<string, Record<string, string>>)[filter]?.[searchTerm] ?? filter;
  83  | 
  84  | // The Delivery Day tests: one filter option each. The name is the test's name in the report; the option is the link text on the page.
  85  | const deliveryDayTests: { option: string; name: string }[] = [
  86  |   { option: "Get It by Tomorrow", name: "verifyingGetItByTomorrowFilterFunctionality" },
  87  |   { option: "Get It in 2 Days", name: "verifyingGetItIn2DaysFilterFunctionality" },
  88  |   { option: "Get It Today", name: "verifyingGetItTodayFilterFunctionality" },
  89  | ];
  90  | 
  91  | // Every test below runs once for each search term in testdata/searchTerms.json (add or remove terms there).
  92  | // Registers a test with its shard tag (utils/ShardGroups.ts): a CI shard runs the tests tagged with its number. It is defined here, not in
  93  | // utils, so the reports show this file as the place of each test.
  94  | const sharded = (title: string, body: (args: PlaywrightTestArgs & PlaywrightTestOptions & PlaywrightWorkerArgs & PlaywrightWorkerOptions, testInfo: TestInfo) => Promise<void> | void): void => {
  95  | 	test(title, { tag: shardTag("main", title) }, body);
  96  | };
  97  | 
  98  | for (const searchTerm of testData.searchTerms) {
  99  | 
  100 | if (appliesTo("brands", searchTerm)) sharded(`${searchTerm}: Verifying brands filter application`, async ({ page }, testInfo) => {
  101 | 
  102 | 
  103 | 
  104 |   const landingPage = new AmazonLandingPage(page);
  105 |   const productPage = new ProductListingPage(page);
  106 |   const genericUtility = new GenericUtility(page,testInfo);
  107 |   const brandFilterFlows = new BrandFilterFlows(page,testInfo);
  108 | 
  109 |   const testName: string = testInfo.title;
  110 |   
  111 |   log.info("Opening the Amazon landing page");
  112 |   await landingPage.openingLandingPage();
  113 |   await genericUtility.clearBlockers();
  114 |   log.info(`Searching for '${searchTerm}'`);
  115 |   await landingPage.givingInputWithinSearchBar(searchTerm);
  116 |   await landingPage.clickingOnSubmitSearchButton();
  117 |   
  118 |  
  119 | 
  120 |   await genericUtility.clearBlockers();
  121 |   log.info("Search submitted; checking that the Brands filter is in the left navigation");
  122 |   await genericUtility.requireFilter("brands");
  123 | 
  124 |   const filterOptions: Locator[] = (await productPage.listBrandsOptionsByNew.all());
  125 |   console.log(`The filteroptions count is ${filterOptions.length}`);
  126 |   log.info(`Brands list: ${filterOptions.length} option(s) found with the new layout locator; ${filterOptions.length === 0 ? "using the old layout locator" : "using the new layout locator"}`);
  127 |   let allResults: Map<string, string | number | boolean | string[] | null>[];
  128 | 
  129 |   if (filterOptions.length == 0) {
  130 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByOld, "brandsold");
  131 |   } else {
  132 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByNew, "brands");
  133 |   }
  134 | 
  135 |   log.info(`Checking the results: ${allResults.length} brand(s) validated, ${brandFilterFlows.notAppliedOptions.length} not applied`);
  136 |   // Filter applied + list has data: every brand option needs a result, and at least one must exist.
  137 |   expect.soft(brandFilterFlows.notAppliedOptions.length, `Every brand option was applied (not applied: ${brandFilterFlows.notAppliedOptions.join('; ') || 'none'})`).toBe(0);
  138 |   requireSome(allResults.length, 'At least one brand was validated (the brand list was not empty)');
  139 | 
  140 |   for (const result of allResults) {
  141 |     const isValid: boolean = result.get('isValid') as boolean;
  142 |     const brand: string = result.get("brand") as string;
  143 |     const mismatches: string[] = result.get("mismatches") as string[];
  144 | 
  145 |     if (!isValid) {
  146 |       console.error(`[${testName}] Brand validation failed for '${brand}'. ${mismatches.length} mismatches found.`);
  147 |       // One failure per brand; the message shows how many titles are wrong and the first one.
  148 |       expect.soft(mismatches.length, `Brand '${brand}': ${mismatches.length} title(s) without the brand. First: ${mismatches[0].slice(0, 400)}`).toBe(0);
  149 |     } else {
```