# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CardFilterChecks.spec.ts >> Laptop: Customer Reviews filter, checked on the cards
- Location: tests/CardFilterChecks.spec.ts:38:7

# Error details

```
Error: Laptop Customer Reviews '4 Stars & Up': the share that fits must be at least 0.95. Not fitting: Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Lapt

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 0.95
Received:    0.9375
```

# Page snapshot

```yaml
- generic [ref=f17e2]:
  - link [ref=f17e3] [cursor=pointer]:
    - /url: https://www.amazon.in/ref=cs_503_logo/
    - img "Amazon.in" [ref=f17e4]
  - paragraph [ref=f17e5]:
    - generic [ref=f17e6]:
      - generic [ref=f17e7]: Oops!
      - generic [ref=f17e8]: It's rush hour and traffic is piling up on that page. Please try again in a short while.If you were trying to place an order, it will not have been processed at this time.
  - paragraph [ref=f17e9]:
    - generic [ref=f17e10]:
      - img "*" [ref=f17e11]
      - link "Go to the Amazon.in home page to continue shopping" [ref=f17e13] [cursor=pointer]:
        - /url: https://www.amazon.in/ref=cs_503_link/
```

# Test source

```ts
  69  | 	"bowers & wilkins": ["zeppelin"],
  70  | 	// Itel's phones and power banks are sold under the Zeno line.
  71  | 	itel: ["zeno"],
  72  | };
  73  | 
  74  | // The brand, or one of its aliases, is a whole word of the title.
  75  | const titleHasBrand = (title: string, brand: string): boolean =>
  76  | 	[brand, ...(brandAliases[cleanName(brand).toLowerCase()] ?? [])].some((name) => hasWholeWord(title, name));
  77  | 
  78  | export const cardRules: { heading: string; description: string; threshold: number; rule: (option: string, card: Card) => Verdict }[] = [
  79  | 	{
  80  | 		// The brand (or an alias of it) is a whole word of the title.
  81  | 		heading: "Brands", description: "the brand, or a known alias of it, is a whole word of the card's title", threshold: 0.9,
  82  | 		rule: (option, card) => card.title === "" ? "no value" : titleHasBrand(card.title, option) ? "fits" : "does not fit",
  83  | 	},
  84  | 	{
  85  | 		// The card's rating is at least the option's stars: "4 Stars & Up" and "4.1 out of 5 stars".
  86  | 		heading: "Customer Reviews", description: "the card's rating is at least the option's stars", threshold: 0.95,
  87  | 		rule: (option, card) => card.rating === "" ? "no value" : firstNumber(card.rating) >= firstNumber(option) ? "fits" : "does not fit",
  88  | 	},
  89  | 	{
  90  | 		// Every card prints a "FREE delivery" line.
  91  | 		heading: "Eligible for Free Delivery", description: "the card prints a \"FREE delivery\" line", threshold: 0.9,
  92  | 		rule: (_option, card) => card.delivery === "" ? "no value" : /free delivery/i.test(card.delivery) ? "fits" : "does not fit",
  93  | 	},
  94  | 	{
  95  | 		// The printed discount is not always the one the filter uses (Mobile, "60% Off or more": 7 of 16 cards print 60% or more, the rest 29% to 43%),
  96  | 		// so the rule allows 5 points below the level and the threshold is low (0.4; the worst share seen without the buffer was 43%).
  97  | 		// It only catches a filter that returns cards that print far less than the level. A card that prints no discount is not judged.
  98  | 		heading: "Discount", description: "the discount the card prints is within 5 points of the option's level or higher (a card that prints none is not judged)", threshold: 0.4,
  99  | 		rule: (option, card) => card.discount === "" ? "no value" : firstNumber(card.discount) >= firstNumber(option) - 5 ? "fits" : "does not fit",
  100 | 	},
  101 | ];
  102 | 
  103 | // The price of the card is inside the range. A side that is open (null) has no limit.
  104 | export function priceVerdict(card: Card, min: number | null, max: number | null): Judged {
  105 | 	const price: number = firstNumber(card.price);
  106 | 	const what: string = `${card.title.slice(0, 40)} ${card.price}`;
  107 | 	if (Number.isNaN(price)) return { what, verdict: "no value" };
  108 | 	return { what, verdict: (min === null || price >= min) && (max === null || price <= max) ? "fits" : "does not fit" };
  109 | }
  110 | 
  111 | // The card agrees with itself: (M.R.P. - price) / M.R.P. rounds to the printed percent. A card that does not print all three is not judged.
  112 | export function selfCheckVerdict(card: Card): Judged {
  113 | 	const price: number = firstNumber(card.price);
  114 | 	const mrp: number = firstNumber(card.mrp);
  115 | 	const printed: number = firstNumber(card.discount);
  116 | 	if ([price, mrp, printed].some(Number.isNaN)) return { what: card.title.slice(0, 40), verdict: "no value" };
  117 | 	return { what: `${card.title.slice(0, 40)} price ${price}, M.R.P. ${mrp}, printed ${printed}%`, verdict: Math.abs(Math.round((mrp - price) / mrp * 100) - printed) <= 1 ? "fits" : "does not fit" };
  118 | }
  119 | 
  120 | 
  121 | // ---- Facts checked on the product pages ----
  122 | 
  123 | // The filter is applied, so the product page must show the label (Pay on Delivery, Top Brand). The exception is a page that says the
  124 | // product cannot be shipped to the chosen location: it has no such label whatever the filter says, so it is not judged.
  125 | export function badgeVerdict(product: BadgeFacts, option: string): Judged {
  126 | 	const what: string = `${product.asin} (${option})`;
  127 | 	if (product.problem !== "" || (product.badge === "" && product.cannotShip)) return { what, verdict: "no value" };
  128 | 	return { what, verdict: product.badge !== "" ? "fits" : "does not fit" };
  129 | }
  130 | 
  131 | // The product is sold by the option's seller, in the buy box or in another offer.
  132 | export function sellerVerdict(product: SellerFacts, option: string): Judged {
  133 | 	const sold: boolean = (product.seller !== "" && sameSeller(product.seller, option)) || product.offerSellers.some((seller) => sameSeller(seller, option));
  134 | 	const noSeller: boolean = product.seller === "" && product.offerSellers.length === 0;
  135 | 	return { what: `${product.asin} (${option}, page shows '${product.seller}')`, verdict: product.problem !== "" || noSeller ? "no value" : sold ? "fits" : "does not fit" };
  136 | }
  137 | 
  138 | // The rating on the card and on the product page: both print "N out of 5 stars", and a difference of one tenth is rounding.
  139 | export function ratingVerdict(product: RatingFacts, cardRatingText: string): Judged {
  140 | 	const cardRating: number = firstNumber(cardRatingText);
  141 | 	const pageRating: number = firstNumber(product.rating);
  142 | 	if (product.problem !== "" || Number.isNaN(cardRating) || Number.isNaN(pageRating)) return { what: product.asin, verdict: "no value" };
  143 | 	return { what: `${product.asin} card ${cardRating}, page ${pageRating}`, verdict: Math.abs(cardRating - pageRating) <= 0.1001 ? "fits" : "does not fit" };
  144 | }
  145 | 
  146 | 
  147 | // ---- Reporting and saving ----
  148 | 
  149 | // Counts the judged items and fails (softly, so every check of the test is reported) when the share that fits is under the threshold.
  150 | // When nothing could be judged (every item shows no value), the check says nothing either way: it is marked "inconclusive" on the test, not failed.
  151 | export function checkShare(label: string, items: Judged[], threshold: number): void {
  152 | 	const fits: number = items.filter((item) => item.verdict === "fits").length;
  153 | 	const misfits: string[] = items.filter((item) => item.verdict === "does not fit").map((item) => item.what);
  154 | 	const noValue: number = items.filter((item) => item.verdict === "no value").length;
  155 | 	const judged: number = fits + misfits.length;
  156 | 	console.log(`${label}: ${fits} of ${judged} fit, ${noValue} show no value${misfits.length > 0 ? `; do not fit: ${misfits.join(" | ")}` : ""}`);
  157 | 
  158 | 	// The same in the test's log, with the items that were not judged: what fits, what does not, and what could not be told.
  159 | 	log.info(`CHECK ${label}: ${fits} of ${judged} judged fit (needs at least ${threshold}), ${noValue} show no value`);
  160 | 	if (misfits.length > 0) log.warn(`${label}: do not fit: ${misfits.join(" | ")}`);
  161 | 	const unjudged: string[] = items.filter((item) => item.verdict === "no value").map((item) => item.what);
  162 | 	if (unjudged.length > 0) log.info(`${label}: not judged (no value): ${unjudged.slice(0, 10).join(" | ")}${unjudged.length > 10 ? ` | ... and ${unjudged.length - 10} more` : ""}`);
  163 | 
  164 | 	if (judged === 0) {
  165 | 		log.warn(`${label}: nothing could be judged, so the check is marked inconclusive (not failed)`);
  166 | 		test.info().annotations.push({ type: "inconclusive", description: `${label}: nothing could be judged (${noValue} show no value)` });
  167 | 		return;
  168 | 	}
> 169 | 	expect.soft(fits / judged, `${label}: the share that fits must be at least ${threshold}. Not fitting: ${misfits.join(" | ")}`).toBeGreaterThanOrEqual(threshold);
      |                                                                                                                                 ^ Error: Laptop Customer Reviews '4 Stars & Up': the share that fits must be at least 0.95. Not fitting: Lenovo V15 G4 AMD Ryzen 5 7520U 15.6 inch FHD Lapt
  170 | }
  171 | 
  172 | // Saves what was read as collected/<search term>__<name>.json, before any check, so it is kept even when a check fails.
  173 | export function saveCollected(searchTerm: string, name: string, data: unknown): void {
  174 | 	const folder: string = process.env.COLLECT_DIR ?? "collected";
  175 | 	const file: string = path.join(folder, `${searchTerm}__${name.replace(/\s+/g, "_")}.json`);
  176 | 	fs.mkdirSync(folder, { recursive: true });
  177 | 	fs.writeFileSync(file, JSON.stringify({ searchTerm, name, collectedAt: new Date().toISOString(), data }, null, 1));
  178 | 	log.info(`Saved what was read to ${file}`);
  179 | }
  180 | 
  181 | // The Seller test does not fail, so its result goes to the log: per option how many products are sold by that seller, and which are not.
  182 | export function logSellerResult(label: string, option: string, judged: Judged[]): void {
  183 | 	const count = (verdict: Verdict): number => judged.filter((item) => item.verdict === verdict).length;
  184 | 	log.info(`CHECK ${label} '${option}': ${count("fits")} of ${judged.length} product(s) sold by that seller, ${count("does not fit")} sold by another, ${count("no value")} unread or with no seller (reported, not failed)`);
  185 | 	const different: string[] = judged.filter((item) => item.verdict === "does not fit").map((item) => item.what);
  186 | 	if (different.length > 0) log.warn(`${label} '${option}': seller mismatch: ${different.join(" | ")}`);
  187 | }
  188 | 
  189 | // Says in the test's log which rule the test applies, so the rest of the log can be read against it.
  190 | export function logRule(rule: string): void {
  191 | 	log.section(`RULE: ${rule}`);
  192 | }
  193 | 
```