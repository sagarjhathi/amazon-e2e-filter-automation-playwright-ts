// Unit test of the test data: the JSON files and the specs agree with each other. It reads the specs as text and never imports them
// (importing a spec would register its browser tests). Pins the case where a filter was added in one place and forgotten in another,
// so its tests never ran and nothing said so.
import { test, expect } from "@playwright/test";
import fs from "node:fs";
import searchTerms from "../testdata/searchTerms.json";
import filterCoverage from "../testdata/filterCoverage.json";
import enabledTests from "../testdata/enabledTests.json";
import { cardRules } from "../utils/CardChecks";

const mainSpec: string = fs.readFileSync("tests/AmazonAll.spec.ts", "utf8");
const cardSpec: string = fs.readFileSync("tests/CardFilterChecks.spec.ts", "utf8");
const coverage = filterCoverage as Record<string, string[]>;
const mainSwitches = enabledTests.main as Record<string, boolean>;
const cardSwitches = enabledTests.cards as Record<string, boolean>;

test("every search term in filterCoverage.json is in searchTerms.json", () => {
	for (const [filter, terms] of Object.entries(coverage)) {
		for (const term of terms) {
			expect(searchTerms.searchTerms, `'${filter}' lists the search term '${term}'`).toContain(term);
		}
	}
});

test("every filter in filterCoverage.json has a switch in enabledTests.json, and the other way round", () => {
	for (const filter of Object.keys(coverage)) {
		expect(mainSwitches, `'${filter}' has no entry in the main block of enabledTests.json`).toHaveProperty([filter]);
	}
	for (const filter of Object.keys(mainSwitches)) {
		expect(coverage, `'${filter}' is switched in enabledTests.json but has no search terms in filterCoverage.json`).toHaveProperty([filter]);
	}
});

test("every main filter is registered by a test in AmazonAll.spec.ts", () => {
	for (const filter of Object.keys(coverage)) {
		// The name is a quoted string in the spec: appliesTo("<filter>", ...), or an entry of the Delivery Day table.
		const registered: boolean = mainSpec.includes(`"${filter}"`);
		expect(registered, `no test in AmazonAll.spec.ts uses the filter '${filter}'`).toBe(true);
	}
});

test("every switch of the card checks belongs to a check in CardFilterChecks.spec.ts", () => {
	const headings: string[] = cardRules.map((one) => one.heading);
	for (const name of Object.keys(cardSwitches)) {
		const registered: boolean = headings.includes(name) || cardSpec.includes(`enabled("${name}")`);
		expect(registered, `no card check is switched by '${name}'`).toBe(true);
	}
});
