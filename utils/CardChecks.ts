import fs from "fs";
import path from "path";
import { expect, test } from "@playwright/test";
import type { Card } from "../pages/ProductListingPage";
import type { BadgeFacts, RatingFacts, SellerFacts } from "../flows/ProductPageFlows";
import Logger from "./Logger";

const log = Logger.for("CardChecks");

// What tests/CardFilterChecks.spec.ts compares and reports. Nothing here opens a page: the flows read, this judges.
//
// The checks are strict by default: every judged item must fit. The share is a setting, not a number in the code. <KEY> is one of
// BRANDS, CUSTOMER_REVIEWS, FREE_DELIVERY, DISCOUNT, PRICE, SELF_CHECK, CARD_RATING, PAY_ON_DELIVERY, TOP_BRAND, SELLER.
//   CARD_THRESHOLD_<KEY>      share of the judged items that must fit, 0 to 1 (default 1: all of them)
//   CARD_NO_VALUE_FAILS_<KEY> true: an item that shows nothing to judge counts as "does not fit", with the reason in its text.
//                             Default true for PRICE and DISCOUNT, false for the others (SELF_CHECK was true until 2026-12-21: a card
//                             that prints no M.R.P. has nothing to compare, so it is listed, not failed)
//   CARD_NOTHING_JUDGED       "fail" (default) or "inconclusive": what a check does when not one item could be judged
//   CARD_DISCOUNT_BUFFER      points a card's "NN% off" may be below the Discount option's level (default 0)
// Also read here: PRODUCTS, BADGE_PRODUCTS, RATING_PRODUCTS (how many pages to open: every card by default, or a number).


// ---- Run settings (environment variables) ----

// How many product pages a check opens. Default: every card on the listing (D46). A whole number from 1 up caps it (a small local run);
// "all", an empty value or anything else means every card.
export function pageLimit(value: string | undefined): number {
	const text: string = (value ?? "").trim().toLowerCase();
	const number: number = Number(text);
	return text !== "" && Number.isInteger(number) && number >= 1 ? number : Number.POSITIVE_INFINITY;
}

export const SELLER_PRODUCTS: number = pageLimit(process.env.PRODUCTS); // product pages opened per Seller option
export const BADGE_PRODUCTS: number = pageLimit(process.env.BADGE_PRODUCTS); // per Top Brands / Pay on Delivery
export const RATING_PRODUCTS: number = pageLimit(process.env.RATING_PRODUCTS); // for the rating check

export type CheckKey = "BRANDS" | "CUSTOMER_REVIEWS" | "FREE_DELIVERY" | "DISCOUNT" | "PRICE" | "SELF_CHECK" | "CARD_RATING" | "PAY_ON_DELIVERY" | "TOP_BRAND" | "SELLER";

// A number from an environment variable; the default when it is not set or is not a number.
const envNumber = (name: string, fallback: number): number => {
	const value: string = (process.env[name] ?? "").trim();
	return value !== "" && Number.isFinite(Number(value)) ? Number(value) : fallback;
};

// "true" or "false" from an environment variable; the default when it is not set to one of them.
const envBoolean = (name: string, fallback: boolean): boolean => {
	const value: string = (process.env[name] ?? "").trim().toLowerCase();
	return value === "true" ? true : value === "false" ? false : fallback;
};

// The share of the judged items that must fit.
export const thresholdOf = (key: CheckKey): number => envNumber(`CARD_THRESHOLD_${key}`, 1);

// Whether an item that shows nothing to judge counts as "does not fit". On by default where the card itself is what is checked.
const NO_VALUE_FAILS_BY_DEFAULT: CheckKey[] = ["PRICE", "DISCOUNT"];
const noValueFails = (key: CheckKey): boolean => envBoolean(`CARD_NO_VALUE_FAILS_${key}`, NO_VALUE_FAILS_BY_DEFAULT.includes(key));

const nothingJudgedIsInconclusive = (): boolean => (process.env.CARD_NOTHING_JUDGED ?? "").trim().toLowerCase() === "inconclusive";

const discountBuffer = (): number => envNumber("CARD_DISCOUNT_BUFFER", 0);

// The share as a sentence for the RULE line of a test: "every judged card must fit", or "at least 90% of the judged cards must fit".
export function shareRule(key: CheckKey, what: string = "cards"): string {
	const threshold: number = thresholdOf(key);
	return threshold >= 1 ? `every judged ${what.replace(/s$/, "")} must fit` : `at least ${Math.round(threshold * 1000) / 10}% of the judged ${what} must fit`;
}


// ---- Verdicts ----

// "no value": the page does not show what the rule needs, so it is listed, not judged.
export type Verdict = "fits" | "does not fit" | "no value";
export type Judged = { what: string; verdict: Verdict };


// ---- Reading numbers and names ----

// The first number in a text: "₹26,000" is 26000, "(44% off)" is 44, "4.1 out of 5 stars" is 4.1, "4 Stars & Up" is 4. NaN when there is none.
export const firstNumber = (text: string): number => Number(text.match(/\d[\d,]*\.?\d*/)?.[0].replace(/,/g, "") ?? NaN);

// A brand or seller name without the "..." Amazon puts at the end of a long one.
const cleanName = (name: string): string => name.replace(/\s*(\.{3}|…)\s*$/, "").replace(/\s+/g, " ").trim();

// The two seller names only have to start the same way, whichever is shorter ("NEW TECH WORLD ..." is cut).
export const sameSeller = (pageSeller: string, option: string): boolean =>
	cleanName(pageSeller).toLowerCase().startsWith(cleanName(option).toLowerCase()) || cleanName(option).toLowerCase().startsWith(cleanName(pageSeller).toLowerCase());

// The word is in the text as a whole word, not as part of a longer one.
const hasWholeWord = (text: string, word: string): boolean =>
	new RegExp(`(^|[^a-z0-9])${cleanName(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`, "i").test(text);


// ---- Filters checked on the cards: the rule of each says whether one card fits the option applied ----

// Names a brand's products are sold under in the titles, besides the brand's own name (lower case, matched as whole words).
// The titles of Apple's products say "iPhone", not "Apple"; Motorola's say "Moto"; and so on. A brand that is not listed is matched by its own name only.
// Add a brand here when a title of its products does not carry its name.
const brandAliases: Record<string, string[]> = {
	apple: ["iphone", "ipad", "macbook", "airpods", "imac"],
	motorola: ["moto"],
	creative: ["sound blaster", "sound blasterx"],
	plantronics: ["poly", "rig"],
	jio: ["jiobharat", "jiophone"],
	"polk audio": ["polk"],
	xiaomi: ["mi", "redmi", "poco"],
	samsung: ["galaxy"],
	google: ["pixel"],
	amazon: ["echo", "kindle", "fire tv", "fire"],
	lenovo: ["thinkpad", "ideapad", "legion", "yoga", "loq"],
	asus: ["rog", "tuf", "vivobook", "zenbook"],
	hp: ["pavilion", "victus", "omen", "envy", "spectre"],
	dell: ["inspiron", "latitude", "alienware", "xps", "vostro"],
	acer: ["aspire", "nitro", "predator", "swift"],
	microsoft: ["surface"],
	// Amazon's titles write the name without the hyphen.
	"audio-technica": ["audio technica"],
	// Its speaker line is sold as "Zeppelin ..." with no brand name in the title.
	"bowers & wilkins": ["zeppelin", "px7s3", "px7 s3"],
	// Itel's phones and power banks are sold under the Zeno line.
	itel: ["zeno"],
	// Seen in card run #50 (2026-12-16): titles say "BlackZone", and "Leaf Bass" / "Leaf Buds" for the brand listed as Leaf Studios.
	"black zone": ["blackzone"],
	"leaf studios": ["leaf"],
	// Seen in card #64 (2026-12-21): Tecno's phones are titled "Spark 50 5G ..." with no brand name.
	tecno: ["spark"],
	// Seen in card #65 (2026-12-21): the same brand spelled another way in titles ("XP-Pen" / "Xp-Pen", "Steel Series", "ANT Glory").
	xppen: ["xp-pen", "xp pen"],
	steelseries: ["steel series"],
	"ant esports": ["ant"],
	// Seen in card #67 (2026-12-23): titles carry the product line or short name ("Sound BlasterX G6", "Logitech UE WONDERBOOM").
	"ultimate ears": ["ue"],
	// Seen in card #68 (2026-12-23): titles carry only the product line ("XBOOM Go", "Speak 410"; "PX7S3" is with Bowers & Wilkins above).
	lg: ["xboom"],
	jabra: ["speak 410"],
};

// The brand, or one of its aliases, is a whole word of the title.
const titleHasBrand = (title: string, brand: string): boolean =>
	[brand, ...(brandAliases[cleanName(brand).toLowerCase()] ?? [])].some((name) => hasWholeWord(title, name));

// The highest "NN% off" anywhere in a text, with the words around it so a log line shows where it came from (a bank offer or a coupon
// also says "% off"). null when the text has none.
function highestOff(text: string): { percent: number; phrase: string } | null {
	let best: { percent: number; phrase: string } | null = null;
	for (const found of text.matchAll(/(\d+)\s*%\s*off/gi)) {
		const percent: number = Number(found[1]);
		if (best === null || percent > best.percent) {
			const start: number = found.index ?? 0;
			best = { percent, phrase: text.slice(Math.max(0, start - 25), start + found[0].length + 25).trim() };
		}
	}
	return best;
}

// The name an item carries in a check's message. For Customer Reviews it holds the card's rating, so a failure shows why (D46, B-43).
export const cardItemName = (heading: string, card: Card): string =>
	heading === "Customer Reviews" ? `${card.title.slice(0, 50)} (${card.rating || "no rating"})` : card.title.slice(0, 50);

export const cardRules: { heading: string; description: string; key: CheckKey; rule: (option: string, card: Card) => Verdict }[] = [
	{
		// The brand (or an alias of it) is a whole word of the title.
		heading: "Brands", description: "the brand, or a known alias of it, is a whole word of the card's title", key: "BRANDS",
		rule: (option, card) => card.title === "" ? "no value" : titleHasBrand(card.title, option) ? "fits" : "does not fit",
	},
	{
		// The card's rating is at least the option's stars: "4 Stars & Up" and "4.1 out of 5 stars".
		heading: "Customer Reviews", description: "the card's rating is at least the option's stars", key: "CUSTOMER_REVIEWS",
		rule: (option, card) => card.rating === "" ? "no value" : firstNumber(card.rating) >= firstNumber(option) ? "fits" : "does not fit",
	},
	{
		// Every card prints a "FREE delivery" line.
		heading: "Eligible for Free Delivery", description: "the card prints a \"FREE delivery\" line", key: "FREE_DELIVERY",
		rule: (_option, card) => card.delivery === "" ? "no value" : /free delivery/i.test(card.delivery) ? "fits" : "does not fit",
	},
	{
		// Amazon's own basis for the Discount filter is not on the page, so nothing is recalculated: the card text shows the option's level or more
		// as "NN% off" anywhere. The text can also hold other "% off" (bank offers, coupons); that can only make a card fit, never fail it, so the
		// phrase that matched is logged and a match that came from a coupon can be seen. A card with no "NN% off" at all is not judged.
		heading: "Discount", description: "the card text shows \"NN% off\" with NN at least the option's level (minus CARD_DISCOUNT_BUFFER points) anywhere in it", key: "DISCOUNT",
		rule: (option, card) => {
			const found = highestOff(card.cardText);
			if (found === null) {
				log.info(`Discount '${option}': ${card.asin} "${card.title.slice(0, 50)}" prints no "NN% off"; the card shows: ${priceExcerpt(card)}`);
				return "no value";
			}
			const fits: boolean = found.percent >= firstNumber(option) - discountBuffer();
			if (fits) log.info(`Discount '${option}': ${card.asin} fits on "${found.phrase}"`);
			else log.info(`Discount '${option}': ${card.asin} "${card.title.slice(0, 50)}" best "% off" is ${found.percent} ("${found.phrase}"); the card shows: ${priceExcerpt(card)}`);
			return fits ? "fits" : "does not fit";
		},
	},
];

// The part of a card from its first price on, for a log line that explains a verdict (the published report keeps no card text).
const priceExcerpt = (card: Card): string => {
	const start: number = card.cardText.indexOf("₹");
	return start < 0 ? "(no price in the text)" : card.cardText.slice(start, start + 220);
};

// The price of the card is inside the range. A side that is open (null) has no limit.
export function priceVerdict(card: Card, min: number | null, max: number | null): Judged {
	const price: number = firstNumber(card.price);
	const what: string = `${card.title.slice(0, 40)} ${card.price}`;
	if (Number.isNaN(price)) return { what, verdict: "no value" };
	const fits: boolean = (min === null || price >= min) && (max === null || price <= max);
	if (!fits) log.info(`Price: ${card.asin} "${card.title.slice(0, 50)}" price ${card.price} is outside ${min ?? "-"} to ${max ?? "-"}; the card shows: ${priceExcerpt(card)}`);
	return { what, verdict: fits ? "fits" : "does not fit" };
}

// The card agrees with itself: (M.R.P. - price) / M.R.P. rounds to the printed percent. A card that does not print all three is not judged.
export function selfCheckVerdict(card: Card): Judged {
	const price: number = firstNumber(card.price);
	const mrp: number = firstNumber(card.mrp);
	const printed: number = firstNumber(card.discount);
	if ([price, mrp, printed].some(Number.isNaN)) return { what: card.title.slice(0, 40), verdict: "no value" };
	return { what: `${card.title.slice(0, 40)} price ${price}, M.R.P. ${mrp}, printed ${printed}%`, verdict: Math.abs(Math.round((mrp - price) / mrp * 100) - printed) <= 1 ? "fits" : "does not fit" };
}


// ---- Facts checked on the product pages ----

// The filter is applied, so the product page must show the label (Pay on Delivery, Top Brand). The exception is a page that says the
// product cannot be shipped to the chosen location: it has no such label whatever the filter says, so it is not judged.
export function badgeVerdict(product: BadgeFacts, option: string): Judged {
	const what: string = `${product.asin} (${option})`;
	if (product.problem !== "" || (product.badge === "" && product.cannotShip)) return { what, verdict: "no value" };
	return { what, verdict: product.badge !== "" ? "fits" : "does not fit" };
}

// The offers panel prints its own count: "11 other options" or "3 options". Java CI logs of 2026-12-19: a panel that says "N other options" holds
// N + 2 seller elements when fully loaded (the other offers, the pinned offer, and one more); it shows 12 first and loads ten at a time as its
// scroll box is moved to the bottom. So the scroll stops when N + 2 elements are read (N when the text says only "N options"), and the list is
// complete from N + 1 (N). Returns null when the text holds no count.
export type PanelNeed = { stopAt: number; completeAt: number };
export function panelOffersNeeded(text: string): PanelNeed | null {
	const match: RegExpExecArray | null = /(\d+)\s+(other\s+)?options?\b/i.exec(text);
	if (!match) return null;
	const count: number = Number(match[1]);
	return match[2] ? { stopAt: count + 2, completeAt: count + 1 } : { stopAt: count, completeAt: count };
}

// The product is sold by the option's seller, in the buy box or in another offer. A seller that is not in the offers read is a mismatch only
// when the list is complete: a list that was cut short or could not be read says nothing, so the page has no value.
export function sellerVerdict(product: SellerFacts, option: string): Judged {
	const sold: boolean = (product.seller !== "" && sameSeller(product.seller, option)) || product.offerSellers.some((seller) => sameSeller(seller, option));
	const noSeller: boolean = product.seller === "" && product.offerSellers.length === 0;
	const verdict: Verdict = product.problem !== "" || noSeller ? "no value" : sold ? "fits" : !product.offersComplete ? "no value" : "does not fit";
	// A page not judged because its offers list was incomplete says why in its text, so the log needs no search.
	const why: string = verdict === "no value" && product.problem === "" && product.offersNote !== "" ? `, ${product.offersNote}` : "";
	return { what: `${product.asin} (${option}, buy box '${product.seller}', offers [${product.offerSellers.join(", ")}]${why})`, verdict };
}

// The rating on the card and on the product page: both print "N out of 5 stars", and a difference of one tenth is rounding.
export function ratingVerdict(product: RatingFacts, cardRatingText: string): Judged {
	const cardRating: number = firstNumber(cardRatingText);
	const pageRating: number = firstNumber(product.rating);
	if (product.problem !== "" || Number.isNaN(cardRating) || Number.isNaN(pageRating)) return { what: product.asin, verdict: "no value" };
	return { what: `${product.asin} card ${cardRating}, page ${pageRating}`, verdict: Math.abs(cardRating - pageRating) <= 0.1001 ? "fits" : "does not fit" };
}


// ---- Reporting and saving ----

// ---- Delivery Day (main suite, `verifyingGetIt...FilterFunctionality`) ----

const MONTHS: string[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// The date in India, `plusDays` after today, written as the cards write it: "12 Dec". Today is read in Asia/Kolkata, not in the
// runner's zone (CI runs in UTC, where it can still be yesterday). The month is from the list above, because a locale may spell it
// differently ("Sept").
export function indiaDay(now: Date = new Date(), plusDays: number = 0): string {
	const parts: Intl.DateTimeFormatPart[] = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(now);
	const part = (type: string): number => Number(parts.find((one) => one.type === type)?.value);
	const day: Date = new Date(Date.UTC(part("year"), part("month") - 1, part("day") + plusDays));
	return `${day.getUTCDate()} ${MONTHS[day.getUTCMonth()]}`;
}

// The words and dates a card's delivery text may carry for a Delivery Day option. Each option allows the earlier days too.
export function deliveryAllowedParts(option: string, now: Date = new Date()): string[] {
	const today: string[] = ["Today", indiaDay(now)];
	const tomorrow: string[] = ["Tomorrow", indiaDay(now, 1)];
	switch (option) {
		case "Get It Today": return today;
		case "Get It by Tomorrow": return [...today, ...tomorrow];
		case "Get It in 2 Days": return [...today, ...tomorrow, indiaDay(now, 2)];
		default: throw new Error(`Unknown Delivery Day option: ${option}`);
	}
}

// The part stands alone in the text: "2 Dec" is not found inside "12 Dec", and "Today" not inside "Todays".
const hasPart = (text: string, part: string): boolean =>
	new RegExp(`(?<![\\w])${part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`).test(text);

// One card: "no value" when its text has no delivery line at all (listed, not judged); "fits" when the text holds one of the allowed
// parts; otherwise "does not fit". A card that names several dates fits when one of them is allowed.
export function deliveryVerdict(cardText: string, allowedParts: string[]): Verdict {
	if (!/delivery|get it by/i.test(cardText)) return "no value";
	return allowedParts.some((part) => hasPart(cardText, part)) ? "fits" : "does not fit";
}


// What is missing when an item shows nothing to judge, for the checks where that is a failure (CARD_NO_VALUE_FAILS_<KEY>).
const NO_VALUE_REASON: Partial<Record<CheckKey, string>> = {
	PRICE: "the card shows no price",
	DISCOUNT: "the card shows no discount ('NN% off' nowhere in its text)",
	SELF_CHECK: "the card does not show all of price, M.R.P. and printed discount",
};

// When the setting for the check says so, an item with "no value" becomes "does not fit" and its text says what is missing.
export function applyNoValuePolicy(key: CheckKey, items: Judged[]): Judged[] {
	if (!noValueFails(key)) return items;
	const reason: string = NO_VALUE_REASON[key] ?? "the page shows nothing to judge";
	return items.map((item) => item.verdict === "no value" ? { what: `${item.what} [${reason}]`, verdict: "does not fit" } : item);
}

// Counts the judged items and fails (softly, so every check of the test is reported) when the share that fits is under the threshold of the check.
// When nothing could be judged (an empty list, or every item shows no value) the check fails too, unless CARD_NOTHING_JUDGED=inconclusive:
// then it is marked "inconclusive" on the test and does not fail.
// Returns what it counted, so a test can write one summary line over all its options (optionsSummary).
export type ShareResult = { fits: number; judged: number; noValue: number; passed: boolean };
export function checkShare(label: string, allItems: Judged[], key: CheckKey): ShareResult {
	const threshold: number = thresholdOf(key);
	const items: Judged[] = applyNoValuePolicy(key, allItems);
	const fits: number = items.filter((item) => item.verdict === "fits").length;
	const misfits: string[] = items.filter((item) => item.verdict === "does not fit").map((item) => item.what);
	// Counted on what was read, before the policy, so the items that show nothing are not hidden when the policy turns them into misfits.
	const noValue: number = allItems.filter((item) => item.verdict === "no value").length;
	const noValueNote: string = noValue > 0 && noValueFails(key) ? ` (counted as not fitting)` : "";
	const judged: number = fits + misfits.length;
	console.log(`${label}: ${fits} of ${judged} fit, ${noValue} show no value${noValueNote}${misfits.length > 0 ? `; do not fit: ${misfits.join(" | ")}` : ""}`);

	// The same in the test's log, with the items that were not judged: what fits, what does not, and what could not be told.
	log.info(`CHECK ${label}: ${fits} of ${judged} judged fit (needs at least ${threshold}), ${noValue} show no value${noValueNote}`);
	if (misfits.length > 0) log.warn(`${label}: do not fit: ${misfits.join(" | ")}`);
	const unjudged: string[] = items.filter((item) => item.verdict === "no value").map((item) => item.what); // empty when the policy counts them as misfits
	if (unjudged.length > 0) log.info(`${label}: not judged (no value): ${unjudged.slice(0, 10).join(" | ")}${unjudged.length > 10 ? ` | ... and ${unjudged.length - 10} more` : ""}`);

	if (judged === 0) {
		const message: string = `${label}: nothing could be judged (${items.length} item(s) read, ${noValue} show no value)`;
		if (nothingJudgedIsInconclusive()) {
			log.warn(`${message}, so the check is marked inconclusive (CARD_NOTHING_JUDGED=inconclusive)`);
			test.info().annotations.push({ type: "inconclusive", description: message });
		} else {
			log.warn(`${message}, so the check fails`);
			expect.soft(false, message).toBe(true);
		}
		return { fits, judged, noValue, passed: false };
	}
	expect.soft(fits / judged, `${label}: the share that fits must be at least ${threshold}. Not fitting: ${misfits.join(" | ")}`).toBeGreaterThanOrEqual(threshold);
	return { fits, judged, noValue, passed: fits / judged >= threshold };
}

// One line at the end of a test that reads its options: how many were judged, which failed (with their share), and what was left out and why.
// One grep for OPTIONS SUMMARY in a test log shows whether the test worked, which option needs a look, and whether the ignore list or Amazon removed any.
export function optionsSummary(label: string, rows: { option: string; result: ShareResult }[], ignored: string[], notApplied: string[], dropped: string[]): string {
	const failed: string[] = rows.filter((row) => !row.result.passed).map((row) => `${row.option} (${row.result.fits} of ${row.result.judged})`);
	const list = (names: string[]): string => names.length === 0 ? "none" : names.join(" | ");
	return `OPTIONS SUMMARY ${label}: ${rows.length} option(s) judged, ${rows.length - failed.length} passed, ${failed.length} failed${failed.length > 0 ? ` [${failed.join(" | ")}]` : ""}; ignored by the list: ${list(ignored)}; not applied: ${list(notApplied)}; dropped (no longer listed): ${list(dropped)}`;
}

// Saves what was read as collected/<search term>__<name>.json, before any check, so it is kept even when a check fails.
export function saveCollected(searchTerm: string, name: string, data: unknown): void {
	const folder: string = process.env.COLLECT_DIR ?? "collected";
	const file: string = path.join(folder, `${searchTerm}__${name.replace(/\s+/g, "_")}.json`);
	fs.mkdirSync(folder, { recursive: true });
	fs.writeFileSync(file, JSON.stringify({ searchTerm, name, collectedAt: new Date().toISOString(), data }, null, 1));
	log.info(`Saved what was read to ${file}`);
}

// The result of the Seller test goes to the log too: per option how many products are sold by that seller, and which are not.
export function logSellerResult(label: string, option: string, judged: Judged[]): void {
	const count = (verdict: Verdict): number => judged.filter((item) => item.verdict === verdict).length;
	log.info(`CHECK ${label} '${option}': ${count("fits")} of ${judged.length} product(s) sold by that seller, ${count("does not fit")} sold by another, ${count("no value")} unread or with no seller`);
	const different: string[] = judged.filter((item) => item.verdict === "does not fit").map((item) => item.what);
	if (different.length > 0) log.warn(`${label} '${option}': seller mismatch: ${different.join(" | ")}`);
}

// One line per Seller test: how many pages were opened, for how many the sellers of all offers were read, and why the others were not judged.
// The reasons are told apart so that one grep shows whether the reader (cut short, panel not read) or Amazon (no seller shown) is behind them.
// Every page falls into at most one "not judged" reason.
export function sellerSummary(label: string, products: SellerFacts[]): string {
	const read: number = products.filter((product) => product.offerSellers.length > 0).length;
	const pageNotRead: number = products.filter((product) => product.problem !== "").length;
	const cutShort: number = products.filter((product) => product.problem === "" && product.offersNote.startsWith("offers cut short")).length;
	const panelNotRead: number = products.filter((product) => product.problem === "" && product.offersNote === "offers panel not read").length;
	const noSeller: number = products.filter((product) => product.problem === "" && product.offersNote === "" && product.seller === "" && product.offerSellers.length === 0).length;
	return `SELLER SUMMARY ${label}: ${products.length} page(s) opened; sellers of all offers read for ${read}; not judged: ${cutShort} offers cut short, ${panelNotRead} offers panel not read, ${pageNotRead} page not read, ${noSeller} no seller shown`;
}

// Says in the test's log which rule the test applies, so the rest of the log can be read against it.
export function logRule(rule: string): void {
	log.section(`RULE: ${rule}`);
}
