import { Locator, Page, TestInfo } from "@playwright/test";
import ProductListingPage, { Card } from "../pages/ProductListingPage";
import GenericUtility from "../utils/GenericUtility";
import Logger from "../utils/Logger";
import RunConfig from "../utils/RunConfig";
import { panelOffersNeeded } from "../utils/CardChecks";

const log = Logger.for("ProductPageFlows");

// Every read says which product it was, and whether its page could be read: problem is "" when it was, otherwise why not (the facts are then empty).
type Visit = { asin: string; title: string; problem: string };

export type SellerFacts = Visit & {
	seller: string; // the seller of the main offer, "" when the buy box shows none
	offerSellers: string[]; // the sellers of all the offers, read only when the main offer is not the expected seller
	offersComplete: boolean; // false when the offers panel was cut short or could not be read (the list may miss the seller)
	offersNote: string; // why the list is not complete: "offers cut short: 12 of 25 elements" or "offers panel not read"; "" when it is complete
};
export type BadgeFacts = Visit & {
	badge: string; // the text of the card (Top Brand, Pay on Delivery), "" when the page has none
	cannotShip: boolean; // the page says the product cannot be shipped to the chosen location, so a missing card says nothing about the filter
};
export type RatingFacts = Visit & { rating: string }; // for example "4.2 out of 5 stars", "" when the page shows none

// Opens the product pages of the cards of a listing, one at a time, and reads one thing from each. There is one method per thing:
// each waits only for what it reads, and has its own fallback when that is not there. When what it reads is missing, a screenshot of the page
// is attached to the test.
// The listing tab is never touched: every product opens in its own tab, and that tab is always closed.
// A page that is odd never throws: it comes back with `problem` filled in. The one exception is a blocked page
// (503 or "Continue shopping"), which skips the test, as in every other flow.
class ProductPageFlows {

	private page: Page;
	private testInfo: TestInfo;

	constructor(page: Page, testInfo: TestInfo) {
		this.page = page;
		this.testInfo = testInfo;
	}


	// ---- The flows: one per thing read ----

	// The seller of each product. Fallback: when the main offer is missing or is not the expected seller, the sellers of all the offers are read.
	async readSellers(cards: Card[], limit: number, isExpectedSeller: (seller: string) => boolean): Promise<SellerFacts[]> {
		return this.visitProducts(cards, limit, { seller: "", offerSellers: [] as string[], offersComplete: true, offersNote: "" }, async (tab, detailPage, asin) => {
			await detailPage.sellerNameIndividualPage.first().waitFor({ state: "attached", timeout: 10_000 }).catch(() => {}); // the buy box loads after the page
			const seller: string = await detailPage.textOf(detailPage.sellerNameIndividualPage);
			const offers = seller !== "" && isExpectedSeller(seller) ? { names: [] as string[], complete: true, note: "" } : await this.readSellersOfAllOffers(tab, detailPage, asin);
			const offerSellers: string[] = offers.names;
			log.info(`Product ${asin}: buy box seller '${seller || "none"}', offers' sellers [${offerSellers.join(", ")}]`);
			if (!(seller !== "" && isExpectedSeller(seller)) && !offerSellers.some(isExpectedSeller)) {
				await this.captureProduct(tab, "expected seller not found", asin);
			}
			return { seller, offerSellers, offersComplete: offers.complete, offersNote: offers.note };
		});
	}

	// The "Top Brand" card of each product. Fallback: when it is not there, the page is reloaded once.
	async readTopBrandBadges(cards: Card[], limit: number): Promise<BadgeFacts[]> {
		return this.visitProducts(cards, limit, { badge: "", cannotShip: false }, async (tab, detailPage, asin) => {
			const found = await this.readBadge(tab, detailPage, detailPage.topBrandBadgeIndividualPage);
			log.info(`Product ${asin}: Top Brand card '${found.badge || "none"}'${found.cannotShip ? " (cannot be shipped to the chosen location)" : ""}`);
			if (found.badge === "") await this.captureProduct(tab, found.cannotShip ? "cannot be shipped here" : "no Top Brand card", asin);
			return found;
		});
	}

	// The "Pay on Delivery" card of each product. Fallback: when it is not there, the page is reloaded once.
	async readPayOnDeliveryBadges(cards: Card[], limit: number): Promise<BadgeFacts[]> {
		return this.visitProducts(cards, limit, { badge: "", cannotShip: false }, async (tab, detailPage, asin) => {
			const found = await this.readBadge(tab, detailPage, detailPage.payOnDeliveryBadgeIndividualPage);
			log.info(`Product ${asin}: Pay on Delivery card '${found.badge || "none"}'${found.cannotShip ? " (cannot be shipped to the chosen location)" : ""}`);
			if (found.badge === "") await this.captureProduct(tab, found.cannotShip ? "cannot be shipped here" : "no Pay on Delivery card", asin);
			return found;
		});
	}

	// The star rating of each product page. Fallback: when it is not there, the page is reloaded once.
	async readRatings(cards: Card[], limit: number): Promise<RatingFacts[]> {
		return this.visitProducts(cards, limit, { rating: "" }, async (tab, detailPage, asin) => {
			const stars: Locator = detailPage.ratingIndividualPage;
			const rating: string = (await this.waitForElement(tab, stars)) ? ((await stars.first().getAttribute("title", { timeout: 3_000 }).catch(() => "")) ?? "") : "";
			log.info(`Product ${asin}: rating '${rating || "none"}'`);
			if (rating === "") await this.captureProduct(tab, "no rating", asin);
			return { rating };
		});
	}


	// ---- Steps ----

	// Opens the first `limit` products of the cards, each ASIN once, with a pause between pages, and runs `readPage` on each.
	// noFacts is what a page that could not be read returns.
	private async visitProducts<T extends object>(cards: Card[], limit: number, noFacts: T, readPage: (tab: Page, detailPage: ProductListingPage, asin: string) => Promise<T>): Promise<(Visit & T)[]> {
		const asins: string[] = [...new Set(cards.map((card) => card.asin).filter((asin) => asin !== ""))].slice(0, limit);
		const reads: (Visit & T)[] = [];

		log.section(`PRODUCT PAGES: ${asins.length} to open, of ${cards.length} card(s) given (the limit is ${limit === Number.POSITIVE_INFINITY ? "none" : limit})`);
		for (let index = 0; index < asins.length; index++) {
			const asin: string = asins[index];
			const title: string = cards.find((card) => card.asin === asin)?.title ?? "";
			log.info(`Product ${index + 1} of ${asins.length}: ${asin} '${title.slice(0, 70)}'`);
			reads.push(await this.visitProduct(asin, title, noFacts, readPage));
			await this.page.waitForTimeout(2_000);
		}
		return reads;
	}

	private async visitProduct<T extends object>(asin: string, title: string, noFacts: T, readPage: (tab: Page, detailPage: ProductListingPage, asin: string) => Promise<T>): Promise<Visit & T> {
		const tab: Page = await this.page.context().newPage();
		try {
			// 1. Open the page. One more try when it does not load.
			const loadProblem: string = await this.openProduct(tab, asin);
			if (loadProblem !== "") {
				log.warn(`Product ${asin}: ${loadProblem}`);
				return { asin, title, problem: loadProblem, ...noFacts };
			}

			// 2. A blocked page skips the test. This is outside the try block below, which would swallow the skip.
			const tabUtility = new GenericUtility(tab, this.testInfo);
			await tabUtility.skipIfBlocked(await tabUtility.clearBlockers(), `opening product ${asin}`);

			log.info(`Product ${asin}: the page loaded (${tab.url().replace(/^https?:\/\/(www\.)?/, "").slice(0, 60)})`);

			// 3. It must be a product page. A page that has not loaded has no title, and would be judged as a page that lacks what the test looks for.
			const detailPage = new ProductListingPage(tab);
			if (!(await detailPage.productTitleIndividualPage.first().waitFor({ state: "attached", timeout: 10_000 }).then(() => true).catch(() => false))) {
				const problem = "the page is not a product page (no title within 10s)";
				log.warn(`Product ${asin}: ${problem}`);
				await this.captureProduct(tab, "page not read", asin);
				return { asin, title, problem, ...noFacts };
			}

			log.info(`Product ${asin}: it is a product page (its title is there); reading it`);

			// 4. Read it. Whatever goes wrong here is reported on the product, not thrown.
			try {
				return { asin, title, problem: "", ...(await readPage(tab, detailPage, asin)) };
			} catch (error) {
				const problem = `reading the page failed: ${error instanceof Error ? error.message.split("\n")[0] : error}`;
				log.warn(`Product ${asin}: ${problem}`);
				await this.captureProduct(tab, "page not read", asin);
				return { asin, title, problem, ...noFacts };
			}
		} finally {
			await tab.close();
		}
	}

	// A screenshot of the product page, attached to the test as evidence of what was missing. Only taken when something is missing.
	private async captureProduct(tab: Page, what: string, asin: string): Promise<void> {
		await new GenericUtility(tab, this.testInfo).capture(this.testInfo, what, asin);
	}

	// Loads the product page, with more tries (RETRIES_PRODUCT_PAGE_LOAD, default 2). Returns "" when it loaded, otherwise the reason.
	private async openProduct(tab: Page, asin: string): Promise<string> {
		let problem: string = "";
		for (let attempt = 1; attempt <= RunConfig.productPageLoadAttempts; attempt++) {
			try {
				await tab.goto(`https://www.amazon.in/dp/${asin}`, { waitUntil: "domcontentloaded" });
				return "";
			} catch (error) {
				problem = `the page did not load (attempt ${attempt}): ${error instanceof Error ? error.message.split("\n")[0] : error}`;
			}
		}
		return problem;
	}

	// The text of a card on the product page, "" when it is not there, and whether the page says the product cannot be shipped to the chosen
	// location (then there is no card to wait for). Otherwise the card is waited for, with the reload fallback of waitForElement.
	private async readBadge(tab: Page, detailPage: ProductListingPage, card: Locator): Promise<{ badge: string; cannotShip: boolean }> {
		if (await detailPage.cannotShipIndividualPage.first().isVisible()) {
			return { badge: await detailPage.textOf(card), cannotShip: true };
		}
		const badge: string = (await this.waitForElement(tab, card)) ? await detailPage.textOf(card) : "";
		const cannotShip: boolean = badge === "" && (await detailPage.cannotShipIndividualPage.first().isVisible());
		return { badge, cannotShip };
	}

	// Waits (5s) for the element to be in the page. When it is not, reloads the page and waits again (RETRIES_PRODUCT_ELEMENT waits, default 2,
	// so one reload; there is no reload after the last wait). True when it showed up.
	private async waitForElement(tab: Page, element: Locator): Promise<boolean> {
		for (let attempt = 1; attempt <= RunConfig.productElementAttempts; attempt++) {
			if (await element.first().waitFor({ state: "attached", timeout: 5_000 }).then(() => true).catch(() => false)) {
				return true;
			}
			if (attempt < RunConfig.productElementAttempts) {
				log.info("The element was not in the page after 5s; reloading the page and waiting again");
				await tab.reload({ waitUntil: "domcontentloaded" }).catch(() => {});
				// A blocked page skips the test, instead of counting as a page without the element.
				const tabUtility = new GenericUtility(tab, this.testInfo);
				await tabUtility.skipIfBlocked(await tabUtility.clearBlockers(), "reloading a product page");
			}
		}
		return false;
	}

	// Opens the panel with all the offers of a product page and returns the seller of each offer (each name once), and whether the list is complete.
	// The panel is opened with "See All Buying Options" (no buy box seller) or the "New (n) from" link (a buy box seller).
	// When the page has neither, the same product is loaded with ?aod=1, which opens the panel by itself.
	// The panel lists 12 offers first and loads ten more each time its scroll box reaches the bottom, so it is scrolled until the elements read
	// reach what its own count promises ("11 other options" means 13 elements, see panelOffersNeeded), or two scrolls in a row bring nothing new,
	// or 15 rounds. The list is complete when the elements read reach the count's lower threshold, or when the panel shows no count. (Card #59:
	// stopping at N + 1 lost the 13th element, and the seller looked absent.) A panel that cannot be read returns no names and "not complete":
	// the page is then not judged (sellerVerdict).
	private async readSellersOfAllOffers(tab: Page, detailPage: ProductListingPage, asin: string): Promise<{ names: string[]; complete: boolean; note: string }> {
		log.info(`Product ${asin}: the main offer is not from the expected seller, so the sellers of all the offers are read`);
		try {
			const openOffers = detailPage.seeAllBuyingOptionsIndividualPage.or(detailPage.otherOffersLinkIndividualPage).first();
			let linkText: string = "none, opened with ?aod=1";
			if (await openOffers.isVisible()) {
				linkText = ((await openOffers.textContent({ timeout: 2_000 }).catch(() => "")) ?? "").replace(/\s+/g, " ").trim();
				await openOffers.click();
			} else {
				await tab.goto(`https://www.amazon.in/dp/${asin}?aod=1`, { waitUntil: "domcontentloaded" });
			}

			// The seller names are in the page about 2s after the click, but Playwright counts them as not visible (the panel keeps
			// them in a collapsed part), so wait for them to be attached, not visible. Nothing in the panel needs to be clicked.
			await detailPage.offerSellersIndividualPage.first().waitFor({ state: "attached", timeout: 10_000 });
			await tab.waitForTimeout(1_000);

			const countText: string = ((await detailPage.offerCountTextIndividualPage.first().textContent({ timeout: 2_000 }).catch(() => "")) ?? "").replace(/\s+/g, " ").trim();
			const need = panelOffersNeeded(countText);
			const startedAt: number = Date.now();
			let scrolls: number = 0;
			let quietRounds: number = 0;
			for (let round = 0; round < 15 && quietRounds < 2; round++) {
				const before: number = await detailPage.offerSellersIndividualPage.count();
				if (need !== null && before >= need.stopAt) {
					break;
				}
				scrolls++;
				// The panel loads the next ten offers when its own scroll box (#all-offers-display-scroller) reaches the bottom. The box is moved
				// there directly, and the last seller is scrolled into view as well (the way that read up to 32 offers on CI).
				await tab.evaluate(() => {
					const box = document.querySelector("#all-offers-display-scroller") || document.querySelector("#aod-container");
					if (box) box.scrollTop = box.scrollHeight;
					const offers = document.querySelectorAll("#aod-offer");
					if (offers.length > 0) offers[offers.length - 1].scrollIntoView(true);
				}).catch(() => {});
				await detailPage.offerSellersIndividualPage.last().scrollIntoViewIfNeeded({ timeout: 3_000 }).catch(() => {});
				await tab.waitForTimeout(1_000);
				quietRounds = (await detailPage.offerSellersIndividualPage.count()) === before ? quietRounds + 1 : 0;
			}

			const total: number = await detailPage.offerSellersIndividualPage.count();
			const complete: boolean = need === null || total >= need.completeAt;
			const names: string[] = (await detailPage.offerSellersIndividualPage.allInnerTexts()).map((name) => name.replace(/\s+/g, " ").trim()).filter((name) => name !== "");
			log.info(`Product ${asin}: the link to the offers says '${linkText}', the panel says '${countText}', ${total} seller elements in the page, ${need?.stopAt ?? "no count"} needed; ${scrolls} scroll(s), ${Date.now() - startedAt} ms; ${names.length} offer(s) from ${new Set(names).size} seller(s) read: ${complete ? "complete" : "CUT SHORT"}`);
			return { names: [...new Set(names)], complete, note: complete ? "" : `offers cut short: ${total} of ${need?.completeAt ?? 0} elements` };
		} catch (error) {
			log.warn(`Product ${asin}: could not read the sellers of all offers (the page is not judged): ${error instanceof Error ? error.message.split("\n")[0] : error}`);
			return { names: [], complete: false, note: "offers panel not read" };
		}
	}
}

export default ProductPageFlows;
