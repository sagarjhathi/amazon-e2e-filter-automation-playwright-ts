// Checks the filters whose result the page states exactly (numbers, labels, ASINs), against the product cards or the product pages.
// One test per filter and search term; a filter the search does not show is skipped. What was read is saved in collected/ before any check.
// The rules and the settings (shares, "no value" policy) are in utils/CardChecks.ts; the steps on the pages are in flows/CardFilterFlows.ts and flows/ProductPageFlows.ts.
//
//  Cards (listing only):  Brands (the brand or an alias in the title), Discount ("NN% off" in the card text is at least the option's level), Customer Reviews, Free delivery,
//                         Price range, and the card's own price / M.R.P. / discount.
//  Product pages:         Pay on Delivery and Top Brands (the label must be there), Seller (the seller sells the product),
//                         and the rating on the card against the rating on the product page.
//
// It has its own config, playwright.card-checks.config.ts (built on the main one).
// Run:  npx playwright test -c playwright.card-checks.config.ts -g "Mobile: Discount" --headed      (or: npm run test:card-checks -- -g "Mobile: Discount")
//       SLOWMO=10000 pause in ms at every action (default 700),  PW_WORKERS=1 browsers at a time,  PRODUCTS=N pages per Seller option (default: every card),
//       BADGE_PRODUCTS=N pages per label filter,  RATING_PRODUCTS=N pages for the rating check (all three default to every card)
import { test, expect, type PlaywrightTestArgs, type PlaywrightTestOptions, type PlaywrightWorkerArgs, type PlaywrightWorkerOptions, type TestInfo } from "@playwright/test";
import { shardTag } from "../utils/ShardGroups";
import ProductListingPage, { Card, hasNoMainOffer, isUnavailable } from "../pages/ProductListingPage";
import GenericUtility from "../utils/GenericUtility";
import CardFilterFlows from "../flows/CardFilterFlows";
import ProductPageFlows from "../flows/ProductPageFlows";
import testData from "../testdata/searchTerms.json";
import enabledTests from "../testdata/enabledTests.json";
import {
	BADGE_PRODUCTS, RATING_PRODUCTS, SELLER_PRODUCTS, Judged,
	badgeVerdict, cardItemName, cardRules, checkShare, optionsSummary, type ShareResult, firstNumber, logRule, logSellerResult, priceVerdict, ratingVerdict, sameSeller, saveCollected, selfCheckVerdict, sellerSummary, sellerVerdict, shareRule,
} from "../utils/CardChecks";
import { useTestLog } from "../utils/TestHooks";
import { ignoredFor } from "../utils/IgnoreList";
import Logger from "../utils/Logger";

const log = Logger.for("CardFilterChecks");

// Every test gets its own log, attached to the report (the flows write to it).
useTestLog();

// A check only runs if it is switched on in testdata/enabledTests.json ("cards"). A missing name counts as on.
const enabled = (name: string): boolean => (enabledTests.cards as Record<string, boolean>)[name] !== false;

// Registers a test with its shard tag (utils/ShardGroups.ts): a CI shard runs the tests tagged with its number. It is defined here, not in
// utils, so the reports show this file as the place of each test.
const sharded = (title: string, body: (args: PlaywrightTestArgs & PlaywrightTestOptions & PlaywrightWorkerArgs & PlaywrightWorkerOptions, testInfo: TestInfo) => Promise<void> | void): void => {
	test(title, { tag: shardTag("card", title) }, body);
};

for (const searchTerm of testData.searchTerms) {

	// ---- Filters checked on the cards ----

	for (const { heading, description, key, rule } of cardRules.filter((rule) => enabled(rule.heading))) {
		sharded(`${searchTerm}: ${heading} filter, checked on the cards`, async ({ page }, testInfo) => {
			logRule(`${searchTerm} ${heading}: every option is applied; ${description}; ${shareRule(key)}`);
			const productPage = new ProductListingPage(page);
			const genericUtility = new GenericUtility(page, testInfo);
			const cardFilterFlows = new CardFilterFlows(page, testInfo);

			await cardFilterFlows.openSearchResults(searchTerm);
			await genericUtility.requireFilter(heading);

			// Options on the ignore list (testdata/ignoredOptions.json) are not applied and not judged; the log and the report say which.
			const ignored = ignoredFor(heading, searchTerm, testInfo).map((entry) => entry.option);
			const results = await cardFilterFlows.applyFilterAndReadCards(productPage.getFilterLinksByHeading(heading), heading, { skipOptions: ignored });
			saveCollected(searchTerm, heading, results);

			expect.soft(cardFilterFlows.notAppliedOptions, "Options not applied").toEqual([]);
			const rows: { option: string; result: ShareResult }[] = [];
			for (const { option, cards } of results) {
				rows.push({ option, result: checkShare(`${searchTerm} ${heading} '${option}'`, cards.map((card) => ({ what: cardItemName(heading, card), verdict: rule(option, card) })), key) });
			}
			log.info(optionsSummary(`${searchTerm} ${heading}`, rows, ignored, cardFilterFlows.notAppliedOptions, cardFilterFlows.droppedOptions));
			expect(results.flatMap((result) => result.cards).length, "At least one card was read").toBeGreaterThan(0);
		});
	}

	if (enabled("Price range")) sharded(`${searchTerm}: Price range filter, checked on the cards`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} Price: every range is applied; the URL and both sliders show the range, and every card price is inside it; ${shareRule("PRICE")}`);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);

		await cardFilterFlows.openSearchResults(searchTerm);
		const results = await cardFilterFlows.applyPriceRangesAndReadCards();
		// Only a search that offers no ranges is skipped. Ranges that were offered but could not be applied fail the test below.
		test.skip(results.length === 0 && cardFilterFlows.notAppliedOptions.length === 0, "This search offers no price ranges");
		saveCollected(searchTerm, "Price", results);

		expect.soft(cardFilterFlows.notAppliedOptions, "Ranges not applied").toEqual([]);
		expect(results.length, "At least one price range was read").toBeGreaterThan(0);
		for (const { option, expectedUrlRange, min, max, urlRange, sliderMin, sliderMax, cards } of results) {
			// Three places state the range: the URL (in paise), the two sliders, and the prices on the cards. A side that is open has no limit to compare.
			expect.soft(urlRange, `'${option}': the range in the URL`).toBe(expectedUrlRange);
			if (min !== null) expect.soft(firstNumber(sliderMin), `'${option}': the lower slider reads '${sliderMin}'`).toBe(min);
			if (max !== null) expect.soft(firstNumber(sliderMax), `'${option}': the upper slider reads '${sliderMax}'`).toBe(max);

			// A card with no main offer has no price to judge (Amazon lists it without one): it is left out, and logged.
			const offered = cards.filter((card) => !hasNoMainOffer(card));
			if (offered.length < cards.length) log.info(`Price '${option}': ${cards.length - offered.length} card(s) with no main offer are not judged: ${cards.filter(hasNoMainOffer).map((card) => card.title.slice(0, 40)).join(" | ")}`);
			checkShare(`${searchTerm} Price '${option}'`, offered.map((card) => priceVerdict(card, min, max)), "PRICE");
		}
	});

	if (enabled("Price, M.R.P. and discount agree")) sharded(`${searchTerm}: price, M.R.P. and printed discount of each card agree`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} card self-check: (M.R.P. - price) / M.R.P. rounds to the printed discount; ${shareRule("SELF_CHECK")}`);
		const productPage = new ProductListingPage(page);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);

		await cardFilterFlows.openSearchResults(searchTerm);
		const cards: Card[] = await productPage.readCards();
		saveCollected(searchTerm, "Card self-check", cards);
		await cardFilterFlows.logCardsThatDisagree(cards);

		checkShare(`${searchTerm} card self-check`, cards.map(selfCheckVerdict), "SELF_CHECK");
	});


	// ---- Filters and facts checked on the product pages ----

	if (enabled("Pay On Delivery")) sharded(`${searchTerm}: Pay On Delivery filter, checked on the product pages`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} Pay On Delivery: the filter is applied; each product page read must show the Pay on Delivery card (a product that cannot be shipped to the location is not judged); ${shareRule("PAY_ON_DELIVERY", "product pages")}`);
		const productPage = new ProductListingPage(page);
		const genericUtility = new GenericUtility(page, testInfo);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);
		const productPageFlows = new ProductPageFlows(page, testInfo);

		await cardFilterFlows.openSearchResults(searchTerm);
		await genericUtility.requireFilter("Pay On Delivery");

		const results = await cardFilterFlows.applyFilterAndReadCards(productPage.getFilterLinksByHeading("Pay On Delivery"), "Pay On Delivery");
		expect.soft(cardFilterFlows.notAppliedOptions, "Options not applied").toEqual([]);
		expect(results.length, "The filter was applied").toBeGreaterThan(0);

		// The filter is applied, so the product pages must show the Pay on Delivery card (the share is a setting). A product with no main offer is not opened.
		const judged: Judged[] = [];
		const saved = [];
		for (const { option, cards } of results) {
			const products = await productPageFlows.readPayOnDeliveryBadges(cards.filter((card) => !hasNoMainOffer(card)), BADGE_PRODUCTS);
			saved.push({ option, products });
			judged.push(...products.map((product) => badgeVerdict(product, option)));
		}
		saveCollected(searchTerm, "Pay On Delivery pages", saved);
		checkShare(`${searchTerm} Pay on Delivery card on the product pages`, judged, "PAY_ON_DELIVERY");
	});

	if (enabled("Top Brands")) sharded(`${searchTerm}: Top Brands filter, checked on the product pages`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} Top Brands: the filter is applied; each product page read must show the Top Brand card; ${shareRule("TOP_BRAND", "product pages")}`);
		const productPage = new ProductListingPage(page);
		const genericUtility = new GenericUtility(page, testInfo);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);
		const productPageFlows = new ProductPageFlows(page, testInfo);
		const topBrands = "Top Brands";

		await cardFilterFlows.openSearchResults(searchTerm);
		await genericUtility.skipIfBlocked(await genericUtility.clearBlockers(), "opening the results");

		// The heading changes with the search ("Cell Phone Brands" for mobiles), so it is found by the option. The filters load after the page: wait up to 10s for it.
		await productPage.getHeadingOfOption(topBrands).waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
		const heading: string = await productPage.textOf(productPage.getHeadingOfOption(topBrands));
		test.skip(heading === "", `This search has no '${topBrands}' option`);

		const results = await cardFilterFlows.applyFilterAndReadCards(productPage.getFilterLinksByHeading(heading), heading, { onlyOptions: [topBrands] });
		expect.soft(cardFilterFlows.notAppliedOptions, "Options not applied").toEqual([]);
		expect(results.length, "The filter was applied").toBeGreaterThan(0);

		// The filter is applied, so the product pages must show the Top Brand card (the share is a setting). A product with no main offer is not opened.
		const judged: Judged[] = [];
		const saved = [];
		for (const { option, cards } of results) {
			const products = await productPageFlows.readTopBrandBadges(cards.filter((card) => !hasNoMainOffer(card)), BADGE_PRODUCTS);
			saved.push({ option, products });
			judged.push(...products.map((product) => badgeVerdict(product, option)));
		}
		saveCollected(searchTerm, "Top Brands pages", saved);
		checkShare(`${searchTerm} Top Brand card on the product pages`, judged, "TOP_BRAND");
	});

	if (enabled("Seller")) sharded(`${searchTerm}: Seller filter, checked on the product pages`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} Seller: each option is applied; the product must be sold by that seller in the buy box or in another offer; ${shareRule("SELLER", "product pages")}`);
		test.setTimeout(60 * 60_000);
		const productPage = new ProductListingPage(page);
		const genericUtility = new GenericUtility(page, testInfo);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);
		const productPageFlows = new ProductPageFlows(page, testInfo);

		await cardFilterFlows.openSearchResults(searchTerm);
		await genericUtility.requireFilter("Seller");

		const ignored = ignoredFor("Seller", searchTerm, testInfo).map((entry) => entry.option);
		const results = await cardFilterFlows.applyFilterAndReadCards(productPage.getFilterLinksByHeading("Seller"), "Seller", { skipOptions: ignored });
		expect.soft(cardFilterFlows.notAppliedOptions, "Options not applied").toEqual([]);

		// The product is sold by the option's seller in the buy box or in another offer. An unavailable product has no offer to read, so it is not opened.
		const judged: Judged[] = [];
		const saved = [];
		const sellerRows: { option: string; result: ShareResult }[] = [];
		for (const { option, cards } of results) {
			const products = await productPageFlows.readSellers(cards.filter((card) => !isUnavailable(card)), SELLER_PRODUCTS, (seller) => sameSeller(seller, option));
			saved.push({ option, products });
			const verdicts: Judged[] = products.map((product) => sellerVerdict(product, option));
			logSellerResult(`${searchTerm} Seller`, option, verdicts);
			if (products.length === 0) log.warn(`${searchTerm} Seller '${option}': no product page was opened (${cards.length} card(s) read, ${cards.filter((card) => isUnavailable(card)).length} unavailable or without a main offer)`);
			// One page that was read and shows no matching seller fails the option (D46). An option where nothing could be judged fails too (B-76): before,
			// it was skipped here and only the overall check below looked, so an option with no page opened (every card without a main offer) passed unseen.
			// CARD_NOTHING_JUDGED=inconclusive turns that into an annotation. The ignore list is the place for an option known to show nothing.
			sellerRows.push({ option, result: checkShare(`${searchTerm} Seller '${option}'`, verdicts, "SELLER") });
			// OLD (B-76), kept until the new rule has run on CI:
			// if (verdicts.some((item) => item.verdict !== "no value")) checkShare(`${searchTerm} Seller '${option}'`, verdicts, "SELLER");
			judged.push(...verdicts);
		}
		log.info(sellerSummary(`${searchTerm} Seller`, saved.flatMap((entry) => entry.products)));
		log.info(optionsSummary(`${searchTerm} Seller`, sellerRows, ignored, cardFilterFlows.notAppliedOptions, cardFilterFlows.droppedOptions));
		saveCollected(searchTerm, "Seller pages", saved);

		// The mismatches are also listed as annotations, so the report shows them without opening the log.
		const different: string[] = judged.filter((item) => item.verdict === "does not fit").map((item) => item.what);
		different.forEach((what) => testInfo.annotations.push({ type: "seller-mismatch", description: what }));
		expect(judged.length, "At least one product page was read").toBeGreaterThan(0);
	});

	if (enabled("Rating card vs product page")) sharded(`${searchTerm}: rating on the card equals the rating on the product page`, async ({ page }, testInfo) => {
		logRule(`${searchTerm} rating: the rating on the card equals the rating on the product page (within 0.1); ${shareRule("CARD_RATING", "product pages")}`);
		test.setTimeout(30 * 60_000);
		const productPage = new ProductListingPage(page);
		const cardFilterFlows = new CardFilterFlows(page, testInfo);
		const productPageFlows = new ProductPageFlows(page, testInfo);

		await cardFilterFlows.openSearchResults(searchTerm);
		const cards: Card[] = (await productPage.readCards()).filter((card) => card.rating !== "" && !isUnavailable(card));
		const cardRatingOf = (asin: string): string => cards.find((card) => card.asin === asin)?.rating ?? "";

		const products = await productPageFlows.readRatings(cards, RATING_PRODUCTS);
		saveCollected(searchTerm, "Rating pages", products.map((product) => ({ ...product, cardRating: cardRatingOf(product.asin) })));

		checkShare(`${searchTerm} card rating against product page`, products.map((product) => ratingVerdict(product, cardRatingOf(product.asin))), "CARD_RATING");
	});
}
