// Unit tests of utils/IgnoreList.ts and of the list in testdata/ignoredOptions.json. No browser, no Amazon.
import { test, expect } from "@playwright/test";
import { entriesFor, isIgnored, reasonOf, sameName } from "../utils/IgnoreList";
import searchTerms from "../testdata/searchTerms.json";
import ignoredOptions from "../testdata/ignoredOptions.json";
import { cardRules, optionsSummary, type Judged } from "../utils/CardChecks";
import type { Card } from "../pages/ProductListingPage";

const list = {
	Brands: [
		{ option: "ist computers", terms: ["Laptop"], why: "reseller" },
		{ option: "KEF", why: "no terms: every search" },
	],
};

test.describe("entriesFor", () => {
	test("an entry with terms applies to those search terms only", () => {
		expect(entriesFor(list, "Brands", "Laptop").map((entry) => entry.option)).toEqual(["ist computers", "KEF"]);
		expect(entriesFor(list, "Brands", "Mobile").map((entry) => entry.option)).toEqual(["KEF"]);
	});
	test("the search term is compared without case", () => {
		expect(entriesFor(list, "Brands", "laptop")).toHaveLength(2);
	});
	test("a check that is not in the list, or has no array, has no entries", () => {
		expect(entriesFor(list, "Seller", "Laptop")).toEqual([]);
		expect(entriesFor({ Seller: "x" }, "Seller", "Laptop")).toEqual([]);
	});
});

test.describe("sameName", () => {
	test("a tab, a no-break space and double spaces count as one space", () => {
		expect(sameName("ist\u00a0computers", "ist computers")).toBe(true);
		expect(sameName("ist\t computers", "IST   Computers ")).toBe(true);
		expect(sameName("oled", "amoled")).toBe(false);
	});
});

test.describe("isIgnored", () => {
	const entries = entriesFor(list, "Brands", "Laptop");
	test("matches without case and extra spaces", () => {
		expect(isIgnored(entries, "IST  Computers")).toBe(true);
		expect(isIgnored(entries, " kef ")).toBe(true);
	});
	test("another option is not ignored, and a name that only contains an entry is not", () => {
		expect(isIgnored(entries, "HP")).toBe(false);
		expect(isIgnored(entries, "ist computers pvt")).toBe(false);
		expect(reasonOf(entries, "ist computers")).toBe("reseller");
		expect(reasonOf(entries, "HP")).toBe("");
	});
});

test.describe("testdata/ignoredOptions.json", () => {
	test("every entry has an option and a reason with evidence, and every key is a check name", () => {
		for (const [check, entries] of Object.entries(ignoredOptions)) {
			if (check.startsWith("_")) continue;
			expect(Array.isArray(entries), `${check} is a list`).toBe(true);
			for (const entry of entries as { option?: string; why?: string; terms?: string[] }[]) {
				expect(entry.option?.trim(), `${check}: an option`).toBeTruthy();
				expect((entry.why ?? "").length, `${check} '${entry.option}': a reason`).toBeGreaterThan(15);
				if (entry.terms) expect(entry.terms.length, `${check} '${entry.option}': terms, if given, are not empty`).toBeGreaterThan(0);
			}
		}
	});
	test("every key is a check that reads the list: a card filter heading, Seller or Display Type (a misspelt key would do nothing)", () => {
		const known: string[] = [...cardRules.map((one) => one.heading), "Seller", "Display Type"];
		for (const check of Object.keys(ignoredOptions).filter((key) => !key.startsWith("_"))) expect(known, `${check} is not a check name`).toContain(check);
	});
	test("no option is listed twice for the same check and search term", () => {
		for (const check of Object.keys(ignoredOptions)) {
			if (check.startsWith("_")) continue;
			for (const term of searchTerms.searchTerms) {
				const names = entriesFor(ignoredOptions, check, term).map((entry) => entry.option.trim().toLowerCase());
				expect(new Set(names).size, `${check} ${term}: ${names.join(", ")}`).toBe(names.length);
			}
		}
	});
});

// The one-line summary at the end of a test (utils/CardChecks.ts optionsSummary).
test.describe("optionsSummary", () => {
	const ok = { fits: 16, judged: 16, noValue: 0, passed: true };
	const bad = { fits: 15, judged: 16, noValue: 0, passed: false };
	test("counts passed and failed options, names the failed ones with their share, and lists what was left out", () => {
		const line: string = optionsSummary("Mobile Brands", [{ option: "Samsung", result: ok }, { option: "Tecno", result: bad }], ["Redmi"], [], ["Lava"]);
		expect(line).toBe("OPTIONS SUMMARY Mobile Brands: 2 option(s) judged, 1 passed, 1 failed [Tecno (15 of 16)]; ignored by the list: Redmi; not applied: none; dropped (no longer listed): Lava");
	});
	test("says none when nothing failed or was left out", () => {
		expect(optionsSummary("Mobile Brands", [{ option: "Samsung", result: ok }], [], [], [])).toBe("OPTIONS SUMMARY Mobile Brands: 1 option(s) judged, 1 passed, 0 failed; ignored by the list: none; not applied: none; dropped (no longer listed): none");
	});
});

// The Tecno alias that goes with the list (card #64): a title that says only "Spark 50" fits the brand Tecno, and another brand's title does not.
test.describe("brand alias tecno", () => {
	const brandRule = cardRules.find((one) => one.heading === "Brands")!.rule;
	const card = (title: string): Card => ({ asin: "B000TEST01", title, price: "", rating: "", discount: "", availability: "", delivery: "", mrp: "", cardText: "" });
	test("Spark 50 fits Tecno; a Samsung title does not", () => {
		const fits: Judged["verdict"] = brandRule("Tecno", card("Spark 50 5G (Champagne Gold, 6GB+128GB) | 6500mAh Battery"));
		expect(fits).toBe("fits");
		expect(brandRule("Tecno", card("Samsung Galaxy M35 5G"))).toBe("does not fit");
	});
	// Card #65: the option is written one way, the titles another. Each alias is the same brand; another brand's title still does not fit.
	test("XP-Pen, Steel Series and ANT spellings fit their brand; look-alike titles do not", () => {
		expect(brandRule("XPPen", card("XP-Pen Artist 12 2nd Gen Display Tablet 11.9-inch"))).toBe("fits");
		expect(brandRule("XPPen", card("Xp-Pen Deco Pro Medium Graphics Drawing Tablet"))).toBe("fits");
		expect(brandRule("XPPen", card("Wacom One Drawing Tablet"))).toBe("does not fit");
		expect(brandRule("SteelSeries", card("Steel Series Arctis GameBuds for PlayStation"))).toBe("fits");
		expect(brandRule("SteelSeries", card("Logitech G Pro X Gaming Headset"))).toBe("does not fit");
		expect(brandRule("Ant Esports", card("ANT Glory 10 Wired USB Headset, On Ear Headphones"))).toBe("fits");
		expect(brandRule("Ant Esports", card("Giant Bass Wireless Headphones"))).toBe("does not fit");
	});
	test("Sound BlasterX fits Creative and UE fits Ultimate Ears; look-alike titles do not", () => {
		expect(brandRule("Creative", card("Sound BlasterX G6, Hi-Res Gaming USB C DAC"))).toBe("fits");
		expect(brandRule("Creative", card("FiiO K3 USB DAC, a sound card alternative"))).toBe("does not fit");
		expect(brandRule("Ultimate Ears", card("Logitech UE WONDERBOOM Portable Speaker"))).toBe("fits");
		expect(brandRule("Ultimate Ears", card("Blue Portable Speaker"))).toBe("does not fit");
	});
	test("XBOOM fits LG, Speak 410 fits Jabra and PX7S3 fits Bowers & Wilkins; look-alike titles do not", () => {
		expect(brandRule("LG", card("XBOOM Go Portable Bluetooth Speaker"))).toBe("fits");
		expect(brandRule("LG", card("Xboomer Portable Speaker"))).toBe("does not fit");
		expect(brandRule("Jabra", card("Speak 410 for PC, Office Speakerphone"))).toBe("fits");
		expect(brandRule("Jabra", card("Office Speaker 410 Speakerphone"))).toBe("does not fit");
		expect(brandRule("Bowers & Wilkins", card("PX7S3/CW Over Ear Noise Cancelling Headphones"))).toBe("fits");
		expect(brandRule("Bowers & Wilkins", card("PX7 S3 Over Ear Headphones"))).toBe("fits");
		expect(brandRule("Bowers & Wilkins", card("PX8 Over Ear Headphones"))).toBe("does not fit");
	});
});
