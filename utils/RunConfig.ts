/**
 * RunConfig decides how much of the site each test covers.
 *
 * Three things are limited:
 *   - filter options : how many options of a filter to try (for example the first 5 brands)
 *   - products       : how many products to open under each filter option
 *   - discount cards : how many product cards to read under each Discount option (cards are read from the
 *                      listing, no page is opened, so this can be higher than the products limit)
 *
 * A limit is either a number ("try at most this many") or 'all' ("try however many the page shows").
 * It is worked out in four steps below.
 */

type Limit = number | 'all';


// STEP 1: What kind of run is this?
//   cron     = the scheduled run (GitHub sets GITHUB_EVENT_NAME=schedule), or a run started with IS_CRON=true
//   standard = everything else: push, pull request, manual run, local run
const runType: 'cron' | 'standard' =
  process.env.GITHUB_EVENT_NAME === 'schedule' || process.env.IS_CRON?.toLowerCase() === 'true' ? 'cron' : 'standard';


// STEP 2: The default limits for each kind of run.
//   These are what a run uses when nothing overrides them in step 3.
//
//                        filter options   products per filter option   discount cards per option
//     standard run       all              all                          all
//     cron run           all              all                          all
//   Since D46 both kinds of run cover everything the page shows; the kind of run is only a label in the log now.
//   A small local run is still possible with FILTER_OPTIONS, PRODUCTS and DISCOUNT_CARDS (step 3).
const DEFAULT_LIMITS: Record<'cron' | 'standard', { filterOptions: Limit; products: Limit; discountCards: Limit }> = {
  standard: { filterOptions: 'all', products: 'all', discountCards: 'all' },
  cron: { filterOptions: 'all', products: 'all', discountCards: 'all' },
};


// STEP 3: Optional override from an environment variable.
//   Set the variable before running to change one limit for that run only, using a number or the word "all":
//     FILTER_OPTIONS=all   PRODUCTS=2   DISCOUNT_CARDS=10
//   If the variable is not set, or holds anything else, there is no override (undefined) and the default is used.
function readOverride(variableName: string): Limit | undefined {
  const value = (process.env[variableName] ?? '').trim().toLowerCase();

  if (value === 'all') {
    return 'all';
  }

  const number = parseInt(value, 10);
  return number >= 0 ? number : undefined;
}


// STEP 4: The limits this run will use: the override if there is one, otherwise the default for this kind of run.
const filterOptionsLimit: Limit = readOverride('FILTER_OPTIONS') ?? DEFAULT_LIMITS[runType].filterOptions;
const productsLimit: Limit = readOverride('PRODUCTS') ?? DEFAULT_LIMITS[runType].products;
const discountCardsLimit: Limit = readOverride('DISCOUNT_CARDS') ?? DEFAULT_LIMITS[runType].discountCards;


import Logger from './Logger';

const log = Logger.for('RunConfig');

// Applies a limit to what the page really shows. 'all' means every one the page shows;
// a number is a cap, and is never more than what the page shows.
function howManyToUse(what: string, limit: Limit, available: number): number {
  const count: number = limit === 'all' ? available : Math.min(limit, available);
  console.log(`[RunConfig] ${what} (${runType} run): limit ${limit}, ${available} on the page, using ${count}`);
  log.info(`${what} (${runType} run): limit ${limit}, ${available} on the page, using ${count}`);
  return count;
}


// STEP 5: How many times to try before giving up (RETRIES_...). A whole number from the minimum up, read from an environment
// variable; a missing or invalid value uses the default, which is the number the code always used. These are tries inside one test
// (Playwright's own test retry is "retries" in playwright.config.ts, a different thing). Nothing reloads the page after the last try.
function readCount(variableName: string, fallback: number, minimum: number): number {
  const text: string = (process.env[variableName] ?? '').trim();
  if (text === '') {
    return fallback;
  }
  const number = Number(text);
  return Number.isInteger(number) && number >= minimum ? number : fallback;
}

export default {
  /** Tries to click a filter option in GenericUtility.safeClickBooleanWithScreenShot (RETRIES_CLICK, default 3). */
  clickAttempts: readCount('RETRIES_CLICK', 3, 1),

  /** Tries to load a product page in ProductPageFlows.openProduct (RETRIES_PRODUCT_PAGE_LOAD, default 2). */
  productPageLoadAttempts: readCount('RETRIES_PRODUCT_PAGE_LOAD', 2, 1),

  /** Times ProductPageFlows.waitForElement waits for an element, with a page reload between the waits (RETRIES_PRODUCT_ELEMENT, default 2). */
  productElementAttempts: readCount('RETRIES_PRODUCT_ELEMENT', 2, 1),

  /** Tries to open a product in a new tab in SharedFilterFlows.openProductTab (RETRIES_OPEN_PRODUCT, default 2). */
  openProductTabAttempts: readCount('RETRIES_OPEN_PRODUCT', 2, 1),

  /** Page reloads before a 503 page is given up on, in GenericUtility.clearBlockers (RETRIES_503_RELOADS, default 3; 0 = no reload). */
  reloads503: readCount('RETRIES_503_RELOADS', 3, 0),

  /** Tries to get past the "Continue shopping" page in CaptchaHandler.handleCaptcha (RETRIES_CAPTCHA, default 2). */
  captchaAttempts: readCount('RETRIES_CAPTCHA', 2, 1),

  /** How many filter options (brands, storage sizes, ...) to walk through, given how many the page lists. */
  filterOptionLimit: (available: number): number => howManyToUse('Filter options', filterOptionsLimit, available),

  /** How many products to open under one applied filter option, given how many the page lists. */
  productLimit: (available: number): number => howManyToUse('Products', productsLimit, available),

  /** How many product cards to read under one applied Discount option (cards are read in the listing, no page is opened). */
  discountCardLimit: (available: number): number => howManyToUse('Discount cards', discountCardsLimit, available),
};
