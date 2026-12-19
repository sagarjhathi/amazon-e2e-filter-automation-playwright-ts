import estimates from "../testdata/shardEstimates.json";

// Splits the tests of a suite into SHARDS groups of about equal run time, so the CI shards finish together (B-5, D46).
// Playwright's own --shard splits by test count, which piles the long Seller tests into one shard.
//
// How: every test carries a tag "@shardN" (set where the test is registered: the `sharded` helper at the top of each spec, which has to live in the spec so reports point at the spec file). A CI shard runs `--grep @shardN`.
// The group of a test is worked out here from the estimated seconds in testdata/shardEstimates.json: the longest test first, each one into
// the group with the least time so far. A test with no estimate counts as DEFAULT_SECONDS, so a new test is never in no group.
// tests-unit/ShardGroups.spec.ts lists both suites and fails unless every test has exactly one tag and the groups are about equal.

export const SHARDS = 4;
export const DEFAULT_SECONDS = 60;

export type Suite = "main" | "card";

const clean = (title: string): string => title.trim();

const secondsOf = (suite: Suite, title: string): number => (estimates[suite] as Record<string, number>)[clean(title)] ?? DEFAULT_SECONDS;

// The group (1 to SHARDS) of every test title in the table, plus the totals per group. Pure: the same table gives the same groups.
export function groupsOf(suite: Suite, extraTitles: string[] = []): { group: Record<string, number>; totals: number[] } {
	const titles: string[] = [...new Set([...Object.keys(estimates[suite]), ...extraTitles.map(clean)])];
	titles.sort((a, b) => secondsOf(suite, b) - secondsOf(suite, a) || a.localeCompare(b));
	const totals: number[] = Array(SHARDS).fill(0);
	const group: Record<string, number> = {};
	for (const title of titles) {
		const lightest: number = totals.indexOf(Math.min(...totals));
		group[title] = lightest + 1;
		totals[lightest] += secondsOf(suite, title);
	}
	return { group, totals };
}

// The tag of one test, "@shard2".
export function shardTag(suite: Suite, title: string): string {
	return `@shard${groupsOf(suite, [title]).group[clean(title)]}`;
}


// What is wrong with a listing of tests (title and tags as Playwright lists them): a test with no shard tag would run in no shard,
// one with two would run twice, and one with a tag other than the table's would break the balance. Empty when all is well.
export function shardTagProblems(suite: Suite, listed: { title: string; tags: string[] }[]): string[] {
	const problems: string[] = [];
	for (const { title, tags } of listed) {
		const shardTags: string[] = tags.filter((tag) => /^shard\d+$/.test(tag));
		if (shardTags.length !== 1) problems.push(`'${title}' has ${shardTags.length} shard tags (needs exactly 1)`);
		else if (`@${shardTags[0]}` !== shardTag(suite, title)) problems.push(`'${title}' has ${shardTags[0]}, the table says ${shardTag(suite, title)}`);
	}
	return problems;
}
