import { Page ,Locator, TestInfo} from '@playwright/test';
import ProductListingPage from '../pages/ProductListingPage';
import CaptchaHandler from './CaptchaHandler';
import Logger from './Logger';
import RunConfig from './RunConfig';

const log = Logger.for('GenericUtility');

class GenericUtility{


  private page:Page;
  private testInfo:TestInfo;
  private productListingPage: ProductListingPage;

 constructor(page: Page, testInfo: TestInfo) {
  this.page = page;
  this.testInfo = testInfo;
  this.productListingPage = new ProductListingPage(page);
}


    


  
/**
 * Gets the page ready for the next action. Waits for the page to settle, then clears whichever blocker is showing:
 * the "Continue shopping" page (via CaptchaHandler) or Amazon's "Service Unavailable" / "rush hour" (503) page.
 * A 503 often outlasts one reload, so it reloads up to MAX_503_RELOADS times with a growing pause, and each round
 * checks both blockers again because a reload can land on "Continue shopping".
 * Returns true when the page is clear, false when a blocker is still showing after all tries. Never throws.
 */
async clearBlockers(): Promise<boolean> {
  const MAX_503_RELOADS: number = RunConfig.reloads503; // RETRIES_503_RELOADS, default 3; the loop below gives up at the last count without reloading
  const captchaHandler = new CaptchaHandler(this.page);
  let pause = 2000; // starts short, doubles each reload, so a brief outage is not waited out for long

  for (let reload = 0; ; reload++) {
    // A click or goto just before this call may still be navigating; checking the old page would miss a blocker.
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});

    // Only call handleCaptcha when the page really is the "Continue shopping" page; it retries and reloads, which a normal page must not get.
    const captchaCleared: boolean = !await captchaHandler.isCaptchaPage(this.page) || await captchaHandler.handleCaptcha(this.page);

    // Title and visible text only: the page source also holds script text that can mention these words on a healthy page.
    let is503 = false;
    let pageTitle = "";
    try {
      pageTitle = await this.page.title();
      const title: string = pageTitle.toLowerCase();
      const bodyText: string = (await this.page.locator("body").innerText({ timeout: 2000 })).toLowerCase();
      // "oops" is the title of the rush-hour page; "503" is the title of the plain error page.
      is503 = title.includes("503") || title.includes("service unavailable") || title.includes("oops") ||
              bodyText.includes("service unavailable") || bodyText.includes("it's rush hour") ||
              bodyText.includes("something went wrong on our end");
    } catch (error) {
      // Page still navigating or closed: treat as not a 503 page rather than failing the test.
      console.warn(`[${this.testInfo.title}] Could not check for the service unavailable page — ${error}`);
      log.warn(`Could not check for the service unavailable page: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`);
    }

    // No 503 on this page, and the captcha check above already ran on it, so the page is ready.
    if (!is503) {
      if (reload > 0) {
        log.info(`Service unavailable (503) page cleared after ${reload} reload(s)`);
      }
      return captchaCleared;
    }
    // Give up instead of looping forever; the caller then fails or skips with the page URL and title in the message.
    if (reload === MAX_503_RELOADS) {
      console.warn(`[${this.testInfo.title}] Service unavailable (503) page still showing after ${MAX_503_RELOADS} reloads at ${this.page.url()}`);
      log.error(`Service unavailable (503) page still showing after ${MAX_503_RELOADS} reloads at ${this.page.url()}; giving up`);
      return false;
    }

    console.warn(`[${this.testInfo.title}] Service unavailable (503) page detected at ${this.page.url()}; reloading in ${pause} ms (${reload + 1}/${MAX_503_RELOADS})`);
    log.warn(`Service unavailable (503) page detected at ${this.page.url()} (title: '${pageTitle}'); reloading in ${pause} ms (${reload + 1}/${MAX_503_RELOADS})`);
    // Pause before reloading: an immediate reload usually hits the same overloaded server and gets the same 503.
    await this.page.waitForTimeout(pause);
    pause = Math.min(pause * 2, 10_000);
    await this.page.reload().catch((error) => console.warn(`[${this.testInfo.title}] Reload after the 503 page failed — ${error}`));
  }
}

// A blocker that remains after recovery is an Amazon availability issue, not a filter failure.
async skipIfBlocked(pageIsClear: boolean, action: string): Promise<void> {
  if (pageIsClear) return;

  const title: string = await this.page.title().catch(() => 'unknown');
  const reason: string = `Blocked by Amazon: a 503 or Continue shopping page persisted while ${action}. URL: ${this.page.url()}. Title: '${title}'.`;
  log.warn(`Skipping the test: ${reason}`);
  this.testInfo.skip(true, reason);
}

// Lets the test hook know this failure came from applying a filter, not checking product data.
markRetryableFailure(reason: string): void {
  this.testInfo.annotations.push({ type: 'retryable-filter-application', description: reason });
  log.warn(`Filter-application failure noted (a spec that retries will retry it once): ${reason}`);
}

/**
 * Makes sure the filter is in the left navigation, otherwise skips the test (never fails it) with the reason:
 *  - Amazon is blocking us (503 page that survives the reloads): "blocked by Amazon".
 *  - The left navigation loaded but this filter is not in it: Amazon shows different filters per session, so skip.
 */
// Keeps only the products whose details were really read. If the product page fails to load, title, features,
// about and tech details are all empty, and that would show up as a false "filter not found" failure.
onlyCapturedProducts(results: Map<string, string | number | boolean | null | string[]>[], testName: string): Map<string, string | number | boolean | null | string[]>[] {
  return results.filter((product) => {
    const details: string = ["title", "keyFeatures", "about", "techDetails"].map((key) => this.safeLower(product.get(key))).join("").trim();
    if (details === "") {
      console.warn(`[${testName}] Product details were not captured for filter '${product.get("filter")}'; not counting it as a mismatch`);
      log.warn(`Product details were not captured for filter '${product.get("filter")}'; not counting it as a mismatch`);
    }
    return details !== "";
  });
}

// Skips the test unless the left navigation shows the filter.
async requireFilter(filterName: string): Promise<void> {
  await this.requireAnyFilter([filterName]);
}

// Skips the test unless the left navigation shows at least one of the filters. Returns the ones it shows.
async requireAnyFilter(filterNames: string[]): Promise<string[]> {
  const isClearBefore: boolean = await this.clearBlockers();
  const presentIn = (shown: string[]): string[] =>
    filterNames.filter((wanted) => shown.some((name) => name.toLowerCase() === wanted.trim().toLowerCase()));

  // The left navigation fills in gradually, so keep re-reading it until a wanted filter appears or 10 s are over.
  const deadline: number = Date.now() + 10_000;
  let found: string[];
  do {
    found = await this.productListingPage.getFilterNames();
    if (presentIn(found).length > 0) break;
    await this.page.waitForTimeout(500);
  } while (Date.now() < deadline);

  // When several filters are wanted, give the rest a moment to appear before deciding which ones the page shows.
  if (filterNames.length > 1 && presentIn(found).length > 0) {
    await this.page.waitForTimeout(1000);
    found = await this.productListingPage.getFilterNames();
  }

  const present: string[] = presentIn(found);
  if (present.length > 0) {
    log.info(`In the left navigation: ${present.map((name) => `'${name}'`).join(', ')}`);
    return present;
  }

  // The 503 page can also appear while waiting for the left navigation, so check for it again before blaming the filter.
  const isClearAfter: boolean = await this.clearBlockers();
  const title: string = await this.page.title().catch(() => '');
  const wantedText: string = filterNames.length === 1 ? `filter '${filterNames[0]}'` : `filters ${filterNames.map((name) => `'${name}'`).join(', ')}`;

  let reason: string;
  if (!isClearBefore || !isClearAfter || found.length === 0) {
    reason = `Blocked by Amazon: the page did not load properly after retries, so ${wantedText} could not be checked. URL: ${this.page.url()}. Title: '${title}'.`;
  } else {
    reason = `None of the ${wantedText} is in the left navigation for this session. The page showed: ${found.join(', ')}.`;
    if (filterNames.length === 1) reason = `Filter '${filterNames[0]}' is not in the left navigation for this session. The page showed: ${found.join(', ')}.`;
  }
  console.warn(`[${this.testInfo.title}] ${reason}`);
  log.warn(`Skipping the test: ${reason}`);
  this.testInfo.skip(true, reason);
  return [];
}

// The link of a Delivery Day option on the listing (Get It Today, Get It by Tomorrow, Get It in 2 Days).
getDeliveryOptionLocator(optionName: string): Locator {
  switch (optionName) {
    case "Get It Today": return this.productListingPage.getItTodayUnderDeliveryDayFilterBy;
    case "Get It by Tomorrow": return this.productListingPage.getItByTomorrowUnderDeliveryDayFilterBy;
    case "Get It in 2 Days": return this.productListingPage.getItInTwoDaysUnderDeliveryDayFilterBy;
    default: throw new Error(`Unknown Delivery Day option: ${optionName}`);
  }
}

// "" when the Delivery Day option is on the page (the test goes on). Otherwise the reason to skip the test, with a screenshot named
// "not offered": Amazon shows "Get It Today" only when same-day delivery exists, so this is expected, often. The reason says which
// headings and which Delivery Day options the page showed, and tells a blocked page apart.
async deliveryOptionMissingReason(optionName: string, searchTerm: string): Promise<string> {
  const option: Locator = this.getDeliveryOptionLocator(optionName);
  const isClearBefore: boolean = await this.clearBlockers();

  // The left navigation fills in gradually: wait (10 s) for the Delivery Day heading, then (5 s) for the option.
  let headings: string[];
  const deadline: number = Date.now() + 10_000;
  do {
    headings = await this.productListingPage.getFilterNames();
    if (headings.some((name) => name.toLowerCase() === "delivery day")) break;
    await this.page.waitForTimeout(500);
  } while (Date.now() < deadline);
  try {
    await option.first().waitFor({ state: "visible", timeout: 5_000 });
    return "";
  } catch {
    // not offered: fall through to the reason
  }

  const isClearAfter: boolean = await this.clearBlockers();
  const title: string = await this.page.title().catch(() => "");
  const offered: string[] = (await this.productListingPage.listDeliveryDayOptionsBy.allInnerTexts().catch(() => [])).map((text) => text.trim()).filter((text) => text !== "");
  await this.capture(this.testInfo, "Delivery Day", "not offered");

  const reason: string = !isClearBefore || !isClearAfter || headings.length === 0
    ? `Blocked by Amazon: the page did not load properly after retries, so '${optionName}' could not be checked for '${searchTerm}'. URL: ${this.page.url()}. Title: '${title}'.`
    : `'${optionName}' is not offered in the Delivery Day group for '${searchTerm}' (Amazon shows Get It Today only when same-day delivery exists). ` +
      `The Delivery Day group showed: ${offered.length > 0 ? offered.join(", ") : "no options (the group is not on the page)"}. ` +
      `The page showed these headings: ${headings.join(", ")}. URL: ${this.page.url()}. Title: '${title}'.`;
  log.warn(`Skipping the test: ${reason}`);
  return reason;
}

// A short form of an Amazon address for the log: host, path, the search term, and the filters ("rh") when there are any.
// The full address carries crid, sprefix, ref... and makes a log line 300 characters long.
shortUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const term = parsed.searchParams.get("k") ?? parsed.searchParams.get("field-keywords");
    const filters = parsed.searchParams.get("rh");
    const kept: string[] = [term ? `k=${term}` : "", filters ? `rh=${filters}` : ""].filter(Boolean);
    return `${parsed.host}${parsed.pathname}${kept.length > 0 ? `?${kept.join("&")}` : ""}`;
  } catch {
    return url.slice(0, 120);
  }
}

// The options of a filter load in gradually, and count() does not wait. So wait (at most 10s) for the first option to
// show (none shown: return 0 at once), then (at most 10s) until the number of options is the same twice, 0.5s apart.
// Returns that number. Never throws; the caller decides what an empty list means.
async waitForFilterOptions(filterOptionsBy: Locator, filterName: string): Promise<number> {
  const shown: boolean = await filterOptionsBy.first().waitFor({ state: 'visible', timeout: 10_000 }).then(() => true).catch(() => false);
  if (!shown) {
    log.warn(`'${filterName}' options did not show within 10s (url: ${this.shortUrl(this.page.url())})`);
    return 0;
  }

  const deadline: number = Date.now() + 10_000;
  let lastCount: number = -1;
  while (Date.now() < deadline) {
    const count: number = await filterOptionsBy.count();
    if (count > 0 && count === lastCount) {
      log.info(`'${filterName}': the options settled at ${count} option(s)`);
      return count;
    }
    lastCount = count;
    await this.page.waitForTimeout(500);
  }
  log.warn(`'${filterName}': the number of options was still changing after 10s (last count ${lastCount})`);
  return lastCount;
}




    
async smoothScrollToElement(locator :Locator) {

await locator.evaluate((element) => {
  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
});        
    
    }    



async openAndGetNewTab(triggerAction: () => Promise<void>, timeoutMs?: number): Promise<Page> {
  const context = this.page.context();
  const [newPage] = await Promise.all([
    context.waitForEvent('page', { timeout: timeoutMs }),
    triggerAction(),
  ]);
  return newPage;
}   


// Visible text of whatever the locator matches, or "" if nothing matches.
// Unlike innerText(), allInnerTexts() does not wait for the element and does not fail on several matches.
async readText(locator: Locator): Promise<string> {
  return (await locator.allInnerTexts()).join("\n").trim();
}

// Every table row inside the container as one line, e.g. "Battery Capacity 5000 milliamp_hours".
// Amazon hides most spec rows behind "See more product details". Visible text skips hidden rows,
// textContent does not, so this still reads them. Returns "" if the container is not on the page.
async readRows(container: Locator): Promise<string> {
  const rows = await container.locator("tr").allTextContents();
  return rows
    .map((row) => row.replace(/\s+/g, " ").trim())
    .filter((row) => row.length > 0)
    .join("\n");
}



async setSliderValue(locator: Locator, value: number): Promise<void> {
  await locator.evaluate((element, val) => {
    (element as HTMLInputElement).value = val.toString();
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}
	





 async clickMoreButtonIfPresent(moreButton: Locator): Promise<void> {
  try {
    if (await moreButton.isVisible()) {
      await this.smoothScrollToElement(moreButton);
      await moreButton.click();
      log.info("Clicked a 'See more' button to expand a list");
    }
    // else: button isn't present — nothing to do, this is a normal, expected outcome
  } catch (error) {
    console.warn(`Unexpected error while clicking the 'more' button: ${error}`);
    log.warn(`Could not click a 'See more' button: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`);
  }
}





  addFieldIfPresent(key :string,value :string, filterValue :string, productIndex :number, result: Map<string, string | number | boolean | null | string[]> ):void {


	 if (value.trim().length>0) {
		 result.set(key, value);
	 } else {
		 result.set(key, null);  
    console.warn(
  `Failed to fetch '${key}' for filter value -> ${filterValue} and index -> ${productIndex}`
);
	 }  

}





/*
 * Uses the built-in String() function, which already handles 
 * converting every type to a string correctly, so narrowing each type
 * by hand would only re-implement what String() already does.
 */
  safeLower(value: unknown): string {
  if (value == null) return "";
  return String(value).toLowerCase();
}





	containsCheck(toBeChecked: string, toBeCheckedIn: string): boolean {

  const list: string[] = toBeChecked.split(/\s+/);

  let bool: boolean = true;
  for (let i = 0; i < list.length; i++) {
    const str: string = list[i];

    if (toBeCheckedIn.includes(str)) {
      console.warn(`Text present in containsCheck method, text checked is "${str}"`);
    } else {
      bool = false;
      console.warn(`Text NOT present in containsCheck method, text checked is "${str}"`);
    }
  }

  return bool;
}



async safeClickBooleanWithScreenShot(locatorr: Locator, filterName: string, filterOption: string): Promise<boolean> {
  console.log(`Within safeClickBooleanWithScreenShot method`);

  let attempts: number = 0;
  const maxAttempts: number = RunConfig.clickAttempts; // RETRIES_CLICK, default 3
  while (attempts < maxAttempts) {
    try {
      await this.smoothScrollToElement(this.productListingPage.getFilterByTypeAndName(filterName, filterOption));

      try {
      //  await this.clickMoreButtonIfPresent(this.productListingPage.getMoreButtonByFilterTypeAndName(filterName));
      } catch (error) {
        console.log(`Could not find more button`);
      }

      await locatorr.click();

      console.log(`Clicked the element using safe click, element is ${locatorr}`);
      await this.capture(this.testInfo, filterOption);

      return true; // success
    } catch (error) {
      console.error(`Actual error: ${error}`);
      console.log(`Retrying click for: ${locatorr} - Attempt ${attempts + 1}`);
      attempts++;

      // The last try failed: no reload (it would only cost time). The screenshot shows the page as it was, and the loop ends.
      if (attempts >= maxAttempts) {
        await this.capture(this.testInfo, filterOption, "failed filter apply screenshot-");
        break;
      }

      try {
        await this.page.reload();
        await this.clearBlockers();

        await this.smoothScrollToElement(this.productListingPage.getFilterByTypeAndName(filterName, filterOption));

        try {
          await this.clickMoreButtonIfPresent(this.productListingPage.getMoreButtonByFilterTypeAndName(filterName));
        } catch (error) {
          console.log(`Could not find more button`);
        }

        await this.capture(this.testInfo, filterOption, "failed filter apply screenshot-");

        console.log(`Refreshing the page, while trying to click -> ${locatorr}`);
      } catch (error) {
        console.error(`Actual error: ${error}`);
      }
    }
  }

  console.log(`Skipping click action: Element not clickable after ${attempts} attempts - ${locatorr}`);
  return false;
}






        async capture(testInfo: TestInfo, ...names: string[]): Promise<string> {
  try {
    const inputNames = names.join("_");
    const fileName = `${inputNames || "screenshot"}_${Date.now()}.png`;
    const filePath = testInfo.outputPath(fileName);

    await this.page.screenshot({ path: filePath });

    await testInfo.attach(inputNames || "screenshot", {
      path: filePath,
      contentType: "image/png",
    });
    
    return filePath;
  } catch (error) {
    console.error(`Screenshot capture failed: ${error}`);
    return "";
  }
}

}
 export default GenericUtility;
