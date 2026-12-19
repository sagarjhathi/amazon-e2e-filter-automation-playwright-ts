// Unit tests of utils/FilterMatcher.ts: plain strings, no browser. Each test pins a real past problem.
import { test, expect } from "@playwright/test";
import { displayTypeMatch, rangeMatch } from "../utils/FilterMatcher";

// A product with only what the matcher reads. The spec table is one "label value" line each.
const product = (over: { title?: string; techDetails?: string; about?: string; keyFeatures?: string }) =>
	({ title: "", keyFeatures: "", about: "", techDetails: "", ...over });

test.describe("displayTypeMatch", () => {
	// D40 said LED is not LCD. D44 changed one direction: the filter "led" or "ips" fits a row that says "LCD" (both are LCD panels and the
	// row often gives only the family). The other direction stays as D40 had it: the filter "lcd" does not fit a row that says only "LED".
	test("the filters IPS and LED fit a row that says LCD (D44)", () => {
		expect(displayTypeMatch("ips", product({ techDetails: "Display Type LCD" })).status).toBe("match");
		expect(displayTypeMatch("led", product({ techDetails: "Display Type LCD" })).status).toBe("match");
		expect(displayTypeMatch("led", product({ techDetails: "Display Type LED" })).status).toBe("match");
	});

	// D49: AMOLED is a kind of OLED, so the filter "oled" fits a row that says AMOLED. The reverse is not proven by the page: a row that
	// says only "OLED" could be a passive-matrix panel, so the filter "amoled" still needs the word "amoled" in the row.
	test("the filter OLED fits an AMOLED row, the filter AMOLED does not fit an OLED row (D49)", () => {
		expect(displayTypeMatch("oled", product({ techDetails: "Display Type AMOLED" })).status).toBe("match");
		expect(displayTypeMatch("oled", product({ techDetails: "Display Type Super AMOLED" })).status).toBe("match");
		expect(displayTypeMatch("amoled", product({ techDetails: "Display Type OLED" })).status).toBe("mismatch");
	});

	// D49 is narrow: AMOLED does not make a row fit lcd, led, ips or tft.
	test("an AMOLED row does not fit the LCD kinds", () => {
		expect(displayTypeMatch("lcd", product({ techDetails: "Display Type AMOLED" })).status).toBe("mismatch");
		expect(displayTypeMatch("led", product({ techDetails: "Display Type AMOLED" })).status).toBe("mismatch");
		expect(displayTypeMatch("ips", product({ techDetails: "Display Type AMOLED" })).status).toBe("mismatch");
	});

	// D44 is narrow: only IPS and LED, only against "lcd". Every other filter still needs its own word in the row.
	test("other filters do not fit a row that says LCD", () => {
		expect(displayTypeMatch("oled", product({ techDetails: "Display Type LCD" })).status).toBe("mismatch");
		expect(displayTypeMatch("amoled", product({ techDetails: "Display Type LCD" })).status).toBe("mismatch");
		expect(displayTypeMatch("ips", product({ techDetails: "Display Type OLED" })).status).toBe("mismatch");
		expect(displayTypeMatch("lcd", product({ techDetails: "Display Type LED" })).status).toBe("mismatch");
	});

	// Pins D40: a title that names the filter must not override the spec row (the "title" source is gone).
	test("the title does not override the spec row", () => {
		const result = displayTypeMatch("amoled", product({ title: "Phone with AMOLED display", techDetails: "Display Type LCD" }));
		expect(result).toEqual({ status: "mismatch", rowValue: "lcd", source: "row" });
	});

	// Pins D40: no "Display Type" row means "not judged", never a match from the title or about text.
	test("a product with no Display Type row is not judged", () => {
		const result = displayTypeMatch("lcd", product({ title: "LCD monitor", about: "a bright LCD display", techDetails: "Brand Acme" }));
		expect(result).toEqual({ status: "unknown", rowValue: "", source: "none" });
	});

	// Pins the whole-word rule: "oled" must not be found inside "pmoled" and "led" not inside "controlled". ("amoled" is the one
	// deliberate exception for the filter "oled", D49, tested above.)
	test("the filter is a whole word of the row", () => {
		expect(displayTypeMatch("oled", product({ techDetails: "Display Type PMOLED" })).status).toBe("mismatch");
		expect(displayTypeMatch("led", product({ techDetails: "Display Type temperature controlled" })).status).toBe("mismatch");
		expect(displayTypeMatch("amoled", product({ techDetails: "Display Type Super AMOLED, 120Hz" })).status).toBe("match");
	});
});

test.describe("rangeMatch", () => {
	const speed = (row: string) => product({ techDetails: `Processor Speed ${row}` });
	const battery = (row: string) => product({ techDetails: `Battery Life ${row}` });

	// Pins the range ends: both ends are inclusive today, so a value just inside matches and a value just outside does not.
	test("a value on and just outside each end of 'x to y'", () => {
		const filter = "7 to 7.9 h";
		expect(rangeMatch(filter, ["battery life"], battery("7 h")).status).toBe("match");
		expect(rangeMatch(filter, ["battery life"], battery("7.9 h")).status).toBe("match");
		expect(rangeMatch(filter, ["battery life"], battery("6.9 h")).status).toBe("mismatch");
		expect(rangeMatch(filter, ["battery life"], battery("8 h")).status).toBe("mismatch");
	});

	test("'up to' has only an upper end and '& above' only a lower end", () => {
		expect(rangeMatch("up to 6.9 h", ["battery life"], battery("6.9 h")).status).toBe("match");
		expect(rangeMatch("up to 6.9 h", ["battery life"], battery("7 h")).status).toBe("mismatch");
		expect(rangeMatch("9 h & above", ["battery life"], battery("9 h")).status).toBe("match");
		expect(rangeMatch("9 h & above", ["battery life"], battery("8.9 h")).status).toBe("mismatch");
		expect(rangeMatch("9 h & above", ["battery life"], battery("48 h")).status).toBe("match");
	});

	// Pins the unit conversion: 800 MHz is 0.8 GHz and 1 TB is 1024 GB, so they compare against a filter in the other unit.
	test("units are converted before comparing", () => {
		expect(rangeMatch("less than 0.99 ghz", ["processor speed"], speed("800 mhz")).status).toBe("match");
		expect(rangeMatch("less than 0.99 ghz", ["processor speed"], speed("2.2 ghz")).status).toBe("mismatch");
		expect(rangeMatch("up to 512 gb", ["storage capacity"], product({ techDetails: "Storage Capacity 1 tb" })).status).toBe("mismatch");
		expect(rangeMatch("up to 512 gb", ["storage capacity"], product({ techDetails: "Storage Capacity 512 gb" })).status).toBe("match");
	});

	// Pins the thousands comma: "3,000" is one number, not 3 and 000.
	test("a thousands comma in the filter or the row is read as one number", () => {
		const filter = "3,000 to 3,999 mah";
		expect(rangeMatch(filter, ["battery capacity"], product({ techDetails: "Battery Capacity 3000 mah" })).status).toBe("match");
		expect(rangeMatch(filter, ["battery capacity"], product({ techDetails: "Battery Capacity 3,999 mAh" })).status).toBe("match");
		expect(rangeMatch(filter, ["battery capacity"], product({ techDetails: "Battery Capacity 4000 mah" })).status).toBe("mismatch");
		expect(rangeMatch(filter, ["battery capacity"], product({ techDetails: "Battery Capacity 2999 mah" })).status).toBe("mismatch");
	});

	// Pins "not judged": no row, or a row with no number, is "unknown", not a mismatch.
	test("no row, or a row with no number, is unknown", () => {
		expect(rangeMatch("up to 6.9 h", ["battery life"], product({ techDetails: "Brand Acme" })).status).toBe("unknown");
		expect(rangeMatch("up to 6.9 h", ["battery life"], battery("long lasting")).status).toBe("unknown");
	});

	// Pins the weak text fallback: with no row, a value plus unit in the title can only pass, and "5 mp" is not found inside "15 mp".
	test("with no row, a whole 'number unit' in the title can match, a part of another number cannot", () => {
		const selfie = rangeMatch("up to 5 mp", ["rear camera"], product({ title: "Phone, 50MP camera and 5 MP selfie" }));
		expect(selfie.status).toBe("match");
		expect(selfie.source).toBe("text");
		expect(rangeMatch("up to 5 mp", ["rear camera"], product({ title: "Phone with a 15 MP camera" })).status).toBe("unknown");
	});
});
