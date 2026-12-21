// The list of filter options a check does not judge (testdata/ignoredOptions.json). Read the header of that file first.
// The key of the list is the name of the check (the filter heading). An ignored option is not applied and not read; the log and the report say so, with the reason.
// IGNORE_LIST=off runs every option, as if the list were empty.
import { type TestInfo } from "@playwright/test";
import ignoredOptions from "../testdata/ignoredOptions.json";
import Logger from "./Logger";

const log = Logger.for("IgnoreList");

export type IgnoredOption = { option: string; terms?: string[]; why: string };

// Compared without case and extra spaces (a no-break space counts as a space): the page spells "OLED" and the test says "oled".
// The flows use this same comparison, so what the log says is ignored is what is left out.
export const sameName = (a: string, b: string): boolean => a.trim().replace(/\s+/g, " ").toLowerCase() === b.trim().replace(/\s+/g, " ").toLowerCase();

// The entries of a list that apply to this check and this search term. Pure: the list is given, so a unit test can use its own.
export function entriesFor(list: Record<string, unknown>, check: string, searchTerm: string): IgnoredOption[] {
	const entries = list[check];
	if (!Array.isArray(entries)) return [];
	return (entries as IgnoredOption[]).filter((entry) => !entry.terms || entry.terms.length === 0 || entry.terms.some((term) => sameName(term, searchTerm)));
}

// True when the option is in the entries.
export const isIgnored = (entries: IgnoredOption[], option: string): boolean => entries.some((entry) => sameName(entry.option, option));

// The reason of the entry for this option, or "".
export const reasonOf = (entries: IgnoredOption[], option: string): string => entries.find((entry) => sameName(entry.option, option))?.why ?? "";

// The entries for a check and a search term from testdata/ignoredOptions.json; empty when IGNORE_LIST=off.
// They are written to the test log, and the test gets an 'ignored-option' annotation for each, so the report shows what was not checked.
export function ignoredFor(check: string, searchTerm: string, testInfo: TestInfo): IgnoredOption[] {
	if ((process.env.IGNORE_LIST ?? "").trim().toLowerCase() === "off") {
		log.info(`${searchTerm} ${check}: IGNORE_LIST=off, no option is left out`);
		return [];
	}
	const entries: IgnoredOption[] = entriesFor(ignoredOptions, check, searchTerm);
	for (const entry of entries) {
		log.info(`${searchTerm} ${check}: option '${entry.option}' is on the ignore list and will not be checked (${entry.why})`);
		testInfo.annotations.push({ type: "ignored-option", description: `${check} '${entry.option}': ${entry.why}` });
	}
	return entries;
}
