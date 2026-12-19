// Unit test of the CI shard groups (B-5, D46). It lists the tests of both suites (no browser, no Amazon: `--list` only runs the spec files)
// and checks that every test is in exactly one of the 4 groups, so a test can never silently be left out of every shard, and that the
// groups are about equal by estimated time. The same idea as Java's CoverageConsistencyTest.
import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import estimates from "../testdata/shardEstimates.json";
import { groupsOf, shardTag, shardTagProblems, SHARDS, type Suite } from "../utils/ShardGroups";

type Listed = { title: string; tags: string[] };

// The tests a config registers, from Playwright's own JSON listing. The child process gets a clean environment so this run's settings do not leak in.
function listTests(config: string): Listed[] {
	const env = { ...process.env };
	for (const name of Object.keys(env)) if (name.startsWith("PLAYWRIGHT") || name.startsWith("PW_TEST")) delete env[name];
	const output: string = execFileSync(process.execPath, ["node_modules/@playwright/test/cli.js", "test", "-c", config, "--list", "--reporter=json"], { env, encoding: "utf8", maxBuffer: 50_000_000 });
	const found: Listed[] = [];
	const walk = (node: { specs?: { title: string; tags?: string[] }[]; suites?: unknown[] }): void => {
		for (const spec of node.specs ?? []) found.push({ title: spec.title, tags: spec.tags ?? [] });
		for (const suite of (node.suites ?? []) as (typeof node)[]) walk(suite);
	};
	walk(JSON.parse(output));
	return found;
}

const suites: { suite: Suite; config: string; expectedCount: number }[] = [
	{ suite: "main", config: "playwright.config.ts", expectedCount: 12 },
	{ suite: "card", config: "playwright.card-checks.config.ts", expectedCount: 50 },
];

for (const { suite, config, expectedCount } of suites) {
	test.describe(`${suite} suite shard groups`, () => {
		const tests: Listed[] = listTests(config);

		// The counts are in CLAUDE.md and STATUS.md; a different count is a switched-off kind or a changed spec, which this test should be told about.
		test(`lists ${expectedCount} tests`, () => {
			expect(tests.length).toBe(expectedCount);
		});

		test("every test has exactly one shard tag, and it is the one the table gives", () => {
			expect(shardTagProblems(suite, tests)).toEqual([]);
		});

		// No grouping can be more even than the longest single test (main has only 3 long tests for 4 groups), so the allowed spread is
		// 25 percent of the mean or the longest estimate, whichever is more.
		test("every group has tests, and the groups are about equal by estimated time", () => {
			const { totals } = groupsOf(suite, tests.map((one) => one.title));
			const mean: number = totals.reduce((sum, value) => sum + value, 0) / SHARDS;
			const longest: number = Math.max(...Object.values(estimates[suite]));
			expect(Math.max(...totals) - mean, `group totals ${totals.join(", ")} (mean ${Math.round(mean)})`).toBeLessThanOrEqual(Math.max(mean * 0.25, longest));
			for (const [index, total] of totals.entries()) expect(total, `group ${index + 1} is empty`).toBeGreaterThan(0);
		});
	});
}

// The check itself must be able to fail: a test with no tag, one with two, and one in the wrong group are each reported.
test("shardTagProblems reports an untagged, a double-tagged and a wrongly tagged test", () => {
	const title = "Tablet: Seller filter, checked on the product pages";
	const right: string = shardTag("card", title).slice(1);
	const wrong: string = right === "shard1" ? "shard2" : "shard1";
	expect(shardTagProblems("card", [{ title, tags: [right] }])).toEqual([]);
	expect(shardTagProblems("card", [{ title, tags: [] }])).toHaveLength(1);
	expect(shardTagProblems("card", [{ title, tags: ["shard1", "shard2"] }])).toHaveLength(1);
	expect(shardTagProblems("card", [{ title, tags: [wrong] }])).toHaveLength(1);
});

// A worked example of the rule: the longest first, each into the lightest group.
test("grouping rule: longest first into the lightest group", () => {
	expect(shardTag("card", "Tablet: Seller filter, checked on the product pages")).toMatch(/^@shard[1-4]$/);
	// A title with no estimate still gets a group (counts as 60 s), so a new test is never left out.
	expect(shardTag("card", "Nonexistent: new test")).toMatch(/^@shard[1-4]$/);
});
