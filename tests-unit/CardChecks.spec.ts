// Unit tests of utils/CardChecks.ts: the verdict rules, the share check and the Delivery Day rule. No browser, no Amazon.
// Each test pins a real past problem or a decision (D38 to D40).
import { test, expect } from "@playwright/test";
import { mrpOfMainOffer, type Card, type PriceBlock } from "../pages/ProductListingPage";
import {
	applyNoValuePolicy, cardItemName, cardRules, checkShare, deliveryAllowedParts, deliveryVerdict, indiaDay, pageLimit, panelOffersNeeded, priceVerdict, selfCheckVerdict, sellerSummary, sellerVerdict, type Judged,
} from "../utils/CardChecks";

const card = (over: Partial<Card>): Card =>
	({ asin: "B000TEST01", title: "", price: "", rating: "", discount: "", availability: "", delivery: "", mrp: "", cardText: "", ...over });

const rule = (heading: string) => {
	const found = cardRules.find((one) => one.heading === heading);
	if (!found) throw new Error(`No card rule for ${heading}`);
	return found.rule;
};

// Sets environment variables for one synchronous test body and puts them back, so tests do not leak settings into each other.
function withEnv(settings: Record<string, string>, body: () => void): void {
	const before: Record<string, string | undefined> = {};
	for (const [name, value] of Object.entries(settings)) {
		before[name] = process.env[name];
		process.env[name] = value;
	}
	try {
		body();
	} finally {
		for (const [name, value] of Object.entries(before)) {
			if (value === undefined) delete process.env[name];
			else process.env[name] = value;
		}
	}
}

const fit: Judged = { what: "fits", verdict: "fits" };
const misfit: Judged = { what: "misfit", verdict: "does not fit" };
const unknown: Judged = { what: "nothing", verdict: "no value" };

test.describe("Price range", () => {
	// Pins the range ends (B-30 era): a price on the end is inside, a price just outside is not, an open side has no limit.
	test("on, just inside and just outside each end", () => {
		const at = (price: string, min: number | null, max: number | null) => priceVerdict(card({ title: "Phone", price }), min, max).verdict;
		expect(at("₹8,000", 8000, 16500)).toBe("fits");
		expect(at("₹16,500", 8000, 16500)).toBe("fits");
		expect(at("₹7,999", 8000, 16500)).toBe("does not fit");
		expect(at("₹16,501", 8000, 16500)).toBe("does not fit");
		expect(at("₹49,001", 49000, null)).toBe("fits");
		expect(at("₹499", null, 700)).toBe("fits");
	});

	// Pins the Indian digit grouping seen on the cards: "₹1,01,559.00" is 101559.
	test("Indian digit grouping is read as one number", () => {
		expect(priceVerdict(card({ price: "₹1,01,559.00" }), 50000, null).verdict).toBe("fits");
	});

	// Pins B-50: a card with no price is "no value" (listed, not judged here); the test itself leaves out no-main-offer cards.
	test("a card with no price is no value", () => {
		expect(priceVerdict(card({ title: "No offer" }), 0, 700).verdict).toBe("no value");
	});
});

test.describe("card self-check (price, M.R.P., printed discount)", () => {
	// Pins the rule: (M.R.P. - price) / M.R.P. rounds to the printed percent, one point of slack.
	test("fits within one point, does not fit beyond", () => {
		expect(selfCheckVerdict(card({ price: "₹14,990", mrp: "₹29,990", discount: "(50% off)" })).verdict).toBe("fits");
		expect(selfCheckVerdict(card({ price: "₹14,990", mrp: "₹29,990", discount: "(49% off)" })).verdict).toBe("fits");
		expect(selfCheckVerdict(card({ price: "₹14,990", mrp: "₹29,990", discount: "(40% off)" })).verdict).toBe("does not fit");
	});

	// Pins B-12: a seller-entered M.R.P. exactly 100 times the price must not agree with a printed 90%.
	test("an M.R.P. of 100 times the price does not fit", () => {
		expect(selfCheckVerdict(card({ price: "₹2,374", mrp: "₹2,37,400", discount: "(90% off)" })).verdict).toBe("does not fit");
	});

	// Pins the rule: a card missing one of the three is not judged by the rule itself (the policy decides what it counts as).
	test("a card missing price, M.R.P. or discount is no value", () => {
		expect(selfCheckVerdict(card({ price: "₹100", mrp: "₹200" })).verdict).toBe("no value");
		expect(selfCheckVerdict(card({ price: "₹100", discount: "(50% off)" })).verdict).toBe("no value");
		expect(selfCheckVerdict(card({ mrp: "₹200", discount: "(50% off)" })).verdict).toBe("no value");
	});
});

test.describe("Discount rule", () => {
	const discount = rule("Discount");

	// Pins D39: the card fits when the highest "NN% off" in its text reaches the option's level.
	test("fits when the highest 'NN% off' reaches the level, does not fit below it", () => {
		const text = card({ cardText: "M.R.P: ₹26,999 (39% off) FREE delivery" });
		expect(discount("25% Off or more", text)).toBe("fits");
		expect(discount("39% Off or more", text)).toBe("fits");
		expect(discount("50% Off or more", text)).toBe("does not fit");
	});

	// Pins D39: other percent text ("5% back", "70% savings") is ignored, so it can neither fit nor hide a misfit.
	test("other percent text is ignored", () => {
		const text = card({ cardText: "(39% off) Up to 5% back with Amazon Pay, save 70% on bundles" });
		expect(discount("50% Off or more", text)).toBe("does not fit");
		expect(discount("50% Off or more", card({ cardText: "Up to 5% back with Amazon Pay, save 70% on bundles" }))).toBe("no value");
	});

	// Pins D39: a card that prints no "NN% off" is no value (the policy then counts it as not fitting).
	test("no 'NN% off' at all is no value", () => {
		expect(discount("25% Off or more", card({ cardText: "FREE delivery Tomorrow" }))).toBe("no value");
	});

	// Pins D38: CARD_DISCOUNT_BUFFER lets a card be a few points under the level, and is 0 when not set.
	test("the buffer setting", () => {
		const text = card({ cardText: "(48% off)" });
		expect(discount("50% Off or more", text)).toBe("does not fit");
		withEnv({ CARD_DISCOUNT_BUFFER: "2" }, () => expect(discount("50% Off or more", text)).toBe("fits"));
	});
});

test.describe("Brands rule", () => {
	const brands = rule("Brands");

	// Pins whole-word matching: "Apple" is not in "Pineapple", and "HP" is not in "chip".
	test("the brand is a whole word of the title", () => {
		expect(brands("Samsung", card({ title: "Samsung Galaxy S24 5G" }))).toBe("fits");
		expect(brands("Apple", card({ title: "Pineapple Slicer Set" }))).toBe("does not fit");
		expect(brands("HP", card({ title: "Fast chip laptop" }))).toBe("does not fit");
	});

	// Pins one real alias: Apple's titles say "iPhone". (No aliases for typos or reseller names: "ist computers" stays a misfit.)
	test("a real alias fits, a reseller label does not", () => {
		expect(brands("Apple", card({ title: "iPhone 15 (128 GB) Black" }))).toBe("fits");
		expect(brands("ist computers", card({ title: "Dell Precision 3591 Mobile Workstation" }))).toBe("does not fit");
	});

	test("a card with no title is no value", () => {
		expect(brands("Apple", card({}))).toBe("no value");
	});
});

test.describe("no value policy and share check", () => {
	// D38, changed 2026-12-21: for Price and Discount a card that shows nothing counts as not fitting; the self-check and the others only list it.
	test("the policy turns no value into does not fit where it is on", () => {
		expect(applyNoValuePolicy("PRICE", [unknown])[0].verdict).toBe("does not fit");
		expect(applyNoValuePolicy("DISCOUNT", [unknown])[0].verdict).toBe("does not fit");
		expect(applyNoValuePolicy("SELF_CHECK", [unknown])[0].verdict).toBe("no value");
		withEnv({ CARD_NO_VALUE_FAILS_SELF_CHECK: "true" }, () => expect(applyNoValuePolicy("SELF_CHECK", [unknown])[0].verdict).toBe("does not fit"));
		expect(applyNoValuePolicy("BRANDS", [unknown])[0].verdict).toBe("no value");
		withEnv({ CARD_NO_VALUE_FAILS_BRANDS: "true" }, () => expect(applyNoValuePolicy("BRANDS", [unknown])[0].verdict).toBe("does not fit"));
		withEnv({ CARD_NO_VALUE_FAILS_PRICE: "false" }, () => expect(applyNoValuePolicy("PRICE", [unknown])[0].verdict).toBe("no value"));
	});

	test("every judged item fits: the check passes", () => {
		checkShare("unit all fit", [fit, fit, unknown], "BRANDS");
	});

	// Pins D38: strict by default. One misfit among the judged fails the check (test.fail: this test passes only if checkShare fails).
	test("one misfit fails a strict check", () => {
		test.fail();
		checkShare("unit one misfit", [fit, fit, misfit], "BRANDS");
	});

	// Pins D38: the share is a setting. 1 of 2 passes a 0.5 share and fails the default.
	test("a share setting below 1 lets the check pass", () => {
		withEnv({ CARD_THRESHOLD_BRANDS: "0.5" }, () => checkShare("unit half", [fit, misfit], "BRANDS"));
	});

	// Pins D38: nothing judged fails (test.fail: passes only if checkShare fails).
	test("nothing judged fails the check", () => {
		test.fail();
		checkShare("unit nothing judged", [unknown, unknown], "BRANDS");
	});

	// Pins D38: CARD_NOTHING_JUDGED=inconclusive turns that failure into an annotation.
	test("nothing judged is only inconclusive when that setting is on", () => {
		withEnv({ CARD_NOTHING_JUDGED: "inconclusive" }, () => checkShare("unit inconclusive", [], "BRANDS"));
		expect(test.info().annotations.some((one) => one.type === "inconclusive")).toBe(true);
	});

	// Pins the policy inside the check: a Price card with no value is a misfit, so it fails the strict check.
	test("a Price card with no value fails the check", () => {
		test.fail();
		checkShare("unit price no value", [fit, unknown], "PRICE");
	});
});

test.describe("Delivery Day rule", () => {
	// 2026-12-11 20:00 UTC is already 12 Dec, 01:30 in India: today is read in India, not on the CI runner's UTC clock.
	const now = new Date("2026-12-11T20:00:00Z");

	test("today and the days after it are dated in India", () => {
		expect(indiaDay(now)).toBe("12 Dec");
		expect(indiaDay(now, 2)).toBe("14 Dec");
		expect(indiaDay(new Date("2026-12-30T20:00:00Z"), 2)).toBe("2 Jan");
		expect(deliveryAllowedParts("Get It Today", now)).toEqual(["Today", "12 Dec"]);
		expect(deliveryAllowedParts("Get It by Tomorrow", now)).toEqual(["Today", "12 Dec", "Tomorrow", "13 Dec"]);
		expect(deliveryAllowedParts("Get It in 2 Days", now)).toEqual(["Today", "12 Dec", "Tomorrow", "13 Dec", "14 Dec"]);
	});

	test("fits, does not fit and no value", () => {
		const tomorrow = deliveryAllowedParts("Get It by Tomorrow", now);
		expect(deliveryVerdict("FREE delivery Tomorrow, 13 Dec", tomorrow)).toBe("fits");
		expect(deliveryVerdict("FREE delivery Today", tomorrow)).toBe("fits");
		expect(deliveryVerdict("Get it by Sat, 12 Dec", tomorrow)).toBe("fits");
		expect(deliveryVerdict("FREE delivery Mon, 15 Dec", tomorrow)).toBe("does not fit");
		expect(deliveryVerdict("Add to cart 4.2 stars", tomorrow)).toBe("no value");
		expect(deliveryVerdict("", tomorrow)).toBe("no value");
	});

	// Pins the stand-alone date rule: "2 Dec" must not be found inside "12 Dec" or "22 Dec".
	test("a date is not found inside a longer one", () => {
		expect(deliveryVerdict("FREE delivery Fri, 12 Dec", ["2 Dec"])).toBe("does not fit");
		expect(deliveryVerdict("FREE delivery Sun, 22 Dec", ["2 Dec"])).toBe("does not fit");
		expect(deliveryVerdict("FREE delivery Tue, 2 Dec", ["2 Dec"])).toBe("fits");
	});

	// Card text is joined without spaces: a date can be followed at once by the next block, which starts with a capital letter.
	// Real text from main run #61 (2026-12-17): the Z Fold7 card under Get It Today.
	test("a date followed at once by the next block is found", () => {
		const today = deliveryAllowedParts("Get It Today", now);
		expect(deliveryVerdict("FREE delivery Sun, 20 DecOr fastest delivery TodayAdd to cart", today)).toBe("fits");
		expect(deliveryVerdict("FREE delivery Tue, 2 DecOr fastest delivery Mon", ["2 Dec"])).toBe("fits");
	});

	// A lower-case letter or digit after the date means a longer word or number: not the same date.
	test("a date is not found at the start of a longer word or number", () => {
		expect(deliveryVerdict("FREE delivery Sun, 20 December", ["20 Dec"])).toBe("does not fit");
		expect(deliveryVerdict("FREE delivery Tomorrows", ["Tomorrow"])).toBe("does not fit");
		expect(deliveryVerdict("FREE delivery Sun, 12 Dec2", ["12 Dec"])).toBe("does not fit");
	});

	// A card that names several dates fits when one of them is allowed (the fastest delivery line).
	test("one allowed date among several is enough", () => {
		expect(deliveryVerdict("FREE delivery Mon, 15 Dec. Or fastest delivery Tomorrow, 13 Dec", deliveryAllowedParts("Get It by Tomorrow", now))).toBe("fits");
	});
});

// The M.R.P. is read from the main offer only. Blocks are real ones from card run #50 (2026-12-16).
test.describe("mrpOfMainOffer", () => {
	const normal = (text: string): PriceBlock => ({ struck: false, text });
	const struck = (text: string): PriceBlock => ({ struck: true, text });

	test("a second offer does not replace the main M.R.P. (Samsung Galaxy Book4 card)", () => {
		const blocks = [normal("₹64,900"), struck("₹85,000"), normal("₹64,950"), struck("₹1,13,090")];
		expect(mrpOfMainOffer(blocks)).toBe("₹85,000");
	});

	test("a unit price before the M.R.P. is skipped", () => {
		expect(mrpOfMainOffer([normal("₹499"), struck("₹49,900/100 g"), struck("₹999")])).toBe("₹999");
	});

	test("a main offer without M.R.P. gives nothing, even when the second offer has one", () => {
		expect(mrpOfMainOffer([normal("₹499"), normal("₹520"), struck("₹999")])).toBe("");
	});

	test("a card with one offer and no blocks", () => {
		expect(mrpOfMainOffer([normal("₹499"), struck("₹999")])).toBe("₹999");
		expect(mrpOfMainOffer([])).toBe("");
	});
});

// D46 (T1): every page limit defaults to every card; a number in the variable still caps it.
test.describe("page limits", () => {
	test("empty, \"all\" and junk mean every card", () => {
		for (const value of [undefined, "", " ", "all", "ALL", "abc", "0", "-3", "2.5"]) {
			expect(pageLimit(value), `value ${JSON.stringify(value)}`).toBe(Number.POSITIVE_INFINITY);
		}
	});

	test("a whole number from 1 up caps the pages", () => {
		expect(pageLimit("3")).toBe(3);
		expect(pageLimit(" 10 ")).toBe(10);
	});

	// The main suite's limits are read when RunConfig is loaded, so it is loaded fresh with the variable set.
	test("RunConfig: no variable uses every product, PRODUCTS=3 wins", () => {
		const load = (products: string | undefined) => {
			const before = process.env.PRODUCTS;
			if (products === undefined) delete process.env.PRODUCTS; else process.env.PRODUCTS = products;
			try {
				delete require.cache[require.resolve("../utils/RunConfig")];
				// eslint-disable-next-line @typescript-eslint/no-require-imports -- a fresh load is the point of this test
				return (require("../utils/RunConfig") as { default: { productLimit: (n: number) => number; discountCardLimit: (n: number) => number } }).default;
			} finally {
				if (before === undefined) delete process.env.PRODUCTS; else process.env.PRODUCTS = before;
			}
		};
		expect(load(undefined).productLimit(16)).toBe(16);
		expect(load(undefined).discountCardLimit(40)).toBe(40);
		expect(load("3").productLimit(16)).toBe(3);
	});
});

// D46 (T4, B-43): the Customer Reviews message names the card's rating.
test.describe("Customer Reviews message", () => {
	test("a 3.9 card under 4 Stars & Up does not fit and its name shows 3.9", () => {
		const low = card({ title: "Some Phone 128 GB", rating: "3.9 out of 5 stars" });
		expect(rule("Customer Reviews")("4 Stars & Up", low)).toBe("does not fit");
		expect(cardItemName("Customer Reviews", low)).toContain("3.9");
	});

	test("a 4.1 card fits, other filters keep the plain title", () => {
		expect(rule("Customer Reviews")("4 Stars & Up", card({ rating: "4.1 out of 5 stars" }))).toBe("fits");
		expect(cardItemName("Brands", card({ title: "Some Phone", rating: "4.1 out of 5 stars" }))).toBe("Some Phone");
	});
});

// D46 (T3, B-10): one Seller product page that was read and shows another seller fails the option.
test.describe("Seller strictness", () => {
	const page = (seller: string, offerSellers: string[] = [], offersComplete: boolean = true, offersNote: string = "") => ({ asin: "B0SELLER01", title: "t", problem: "", seller, offerSellers, offersComplete, offersNote });

	test("buy box or an offer names the seller: fits; a name with a different word: does not fit", () => {
		expect(sellerVerdict(page("Dawntech Etel"), "Dawntech Etel").verdict).toBe("fits");
		expect(sellerVerdict(page("Other Shop", ["Dawntech Etel"]), "Dawntech Etel").verdict).toBe("fits");
		const wrong = sellerVerdict(page("Other Shop", ["Third Shop"]), "Dawntech Etel");
		expect(wrong.verdict).toBe("does not fit");
		expect(wrong.what).toContain("Other Shop");
		expect(wrong.what).toContain("Third Shop");
	});

	test("a page that could not be read is not judged", () => {
		expect(sellerVerdict({ ...page(""), problem: "page not read" }, "Dawntech Etel").verdict).toBe("no value");
	});

	// The offers panel loads about 10 offers and the rest as it is scrolled; a list that was cut short or not read says nothing.
	test("seller not in the list, panel could not be read: no value", () => {
		expect(sellerVerdict(page("Other Shop", [], false), "Dawntech Etel").verdict).toBe("no value");
	});
	test("seller not in a cut-short list: no value", () => {
		expect(sellerVerdict(page("Other Shop", ["A", "B", "C"], false), "Dawntech Etel").verdict).toBe("no value");
	});
	test("seller in a cut-short list: fits", () => {
		expect(sellerVerdict(page("Other Shop", ["A", "Dawntech Etel"], false), "Dawntech Etel").verdict).toBe("fits");
	});
	test("seller not in a complete list: does not fit", () => {
		expect(sellerVerdict(page("Other Shop", ["A", "B"], true), "Dawntech Etel").verdict).toBe("does not fit");
	});
	// Java CI logs of 2026-12-19: "N other options" holds N + 2 elements when fully loaded. Stop at N + 2, complete from N + 1.
	test("the panel's own count: 'N other options' needs N + 2 elements to stop and N + 1 to be complete", () => {
		expect(panelOffersNeeded("11 other options")).toEqual({ stopAt: 13, completeAt: 12 });
		expect(panelOffersNeeded("14 other options")).toEqual({ stopAt: 16, completeAt: 15 });
		expect(panelOffersNeeded("1 other option")).toEqual({ stopAt: 3, completeAt: 2 });
		expect(panelOffersNeeded("Currently, there are no other sellers matching your location")).toBeNull();
	});
	test("the panel's own count: 'N options' needs N, no count means complete (null)", () => {
		expect(panelOffersNeeded("3 options")).toEqual({ stopAt: 3, completeAt: 3 });
		expect(panelOffersNeeded("")).toBeNull();
	});

	// The reason a page is not judged is in its text, and no verdict changes because of it.
	test("a page not judged names why: cut short or panel not read", () => {
		const cut = sellerVerdict(page("Other Shop", ["A", "B"], false, "offers cut short: 12 of 13 elements"), "Dawntech Etel");
		expect(cut.verdict).toBe("no value");
		expect(cut.what).toContain("offers cut short: 12 of 13 elements");
		const unread = sellerVerdict(page("Other Shop", [], false, "offers panel not read"), "Dawntech Etel");
		expect(unread.verdict).toBe("no value");
		expect(unread.what).toContain("offers panel not read");
	});
	test("a judged page does not carry the note, a seller found in a cut-short list still fits", () => {
		expect(sellerVerdict(page("Other Shop", ["A"], true), "Dawntech Etel").what).not.toContain("cut short");
		const found = sellerVerdict(page("Other Shop", ["A", "Dawntech Etel"], false, "offers cut short: 12 of 13 elements"), "Dawntech Etel");
		expect(found.verdict).toBe("fits");
		expect(found.what).not.toContain("cut short");
	});

	test("the summary line counts each not-judged reason once", () => {
		const facts = [
			page("Dawntech Etel"),                                                           // buy box is the seller: panel not opened
			page("Other Shop", ["A", "B", "Dawntech Etel"]),                                 // panel read
			page("Other Shop", ["A", "B"], false, "offers cut short: 12 of 13 elements"),    // cut short
			page("Other Shop", [], false, "offers panel not read"),                          // panel not read
			page("", [], false, "offers panel not read"),                                    // no seller and panel not read: counted once, as not read
			page(""),                                                                        // no seller shown
			{ ...page(""), problem: "page not read" },                                       // page not read
		];
		expect(sellerSummary("Laptop Seller", facts)).toBe(
			"SELLER SUMMARY Laptop Seller: 7 page(s) opened; sellers of all offers read for 2; not judged: 1 offers cut short, 2 offers panel not read, 1 page not read, 1 no seller shown");
	});

	// Must fail: one mismatch among readable pages (test.fail passes only if checkShare fails).
	test("one mismatch fails the option", () => {
		test.fail();
		checkShare("unit seller one mismatch", [fit, fit, misfit], "SELLER");
	});

	test("all readable pages fit, an unreadable one is left out: passes", () => {
		checkShare("unit seller all fit", [fit, fit, unknown], "SELLER");
	});
});
