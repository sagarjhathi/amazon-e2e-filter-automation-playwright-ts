import { Locator, Page } from '@playwright/test';

// What one product card on the listing prints. A value the card does not show is "".
export type Card = { asin: string; title: string; price: string; rating: string; discount: string; availability: string; delivery: string; mrp: string; cardText: string };

// One price block of a card, in page order. struck is true for the struck-through kind (the M.R.P. or a unit price).
export type PriceBlock = { struck: boolean; text: string };

// The M.R.P. of the MAIN offer: the last struck-through block before the second normal price block, where a second offer
// ("Another way to buy", "Get it faster") starts. A unit price ("(₹49,900/100 g)") is also struck-through and comes before the
// M.R.P., so the last one is kept. Seen in card run #50 (2026-12-16): a Samsung Galaxy Book4 card printed price 64,900 and
// M.R.P. 85,000, then a second offer with M.R.P. 1,13,090; reading the last struck-through block of the whole card took the second one.
export function mrpOfMainOffer(blocks: PriceBlock[]): string {
    let normalBlocks = 0;
    let mrp = "";
    for (const block of blocks) {
        if (!block.struck) {
            normalBlocks++;
            if (normalBlocks === 2) break;
        } else {
            mrp = block.text;
        }
    }
    return mrp;
}

// "Currently unavailable" means no offer at all, so there is no seller to read. "No featured offers available" is not this: offers exist.
export const isUnavailable = (card: Card): boolean => /currently unavailable/i.test(card.availability);

// No main offer at all: "Currently unavailable", or "No featured offers available" (other offers exist, but none is the main one).
// Such a product has no buy box, so its page may lack the cards that sit next to it (Pay on Delivery, Top Brand).
export const hasNoMainOffer = (card: Card): boolean => card.availability !== "";

class ProductListingPage {

    private page: Page;


    public listOfFilterNameInLeftNav: Locator;

    public listBrandsOptionsByNew: Locator;
    public listBrandsOptionsByOld: Locator;
    public listDisplayTypeOptionsBy: Locator;
    public listDiscountOptionsBy: Locator;
    public listBatteryLifeOptionsBy: Locator;
    public listBatteryCapacityOptionsBy: Locator;
    public listBatteryPowerOptionsBy: Locator;
    public listBatteryChargeTimeOptionsBy: Locator;
    public listDeliveryDayOptionsBy: Locator;
    public listMobilePhonePrimaryCameraResolutionOptionsBy: Locator;

    public getItByTomorrowUnderDeliveryDayFilterBy: Locator;
    public getItInTwoDaysUnderDeliveryDayFilterBy: Locator;
    public eligibleForFreeDelivery: Locator;
    public getItTodayUnderDeliveryDayFilterBy: Locator;

    public seeMoreButtonUnderOperatingSystemFilter: Locator;
    public seeMoreButtonUnderBrandFilter: Locator;

    public listOrganicProductCardsBy: Locator;
    public listOrganicCardTitlesBy: Locator;

    public priceMinSliderButton: Locator;
    public priceMaxSliderButton: Locator;
    public pricePresetLinksBy: Locator;
    public priceClearLinkBy: Locator;
    public ratingIndividualPage: Locator;
    public productTitleIndividualPage: Locator;
    public cannotShipIndividualPage: Locator;


    public productNameListingPageBy: Locator;
    public productNameIndividualPage: Locator;
    public sellerNameIndividualPage: Locator;
    public seeAllBuyingOptionsIndividualPage: Locator;
    public otherOffersLinkIndividualPage: Locator;
    public offerSellersIndividualPage: Locator;
    public offerCountTextIndividualPage: Locator;
    public topBrandBadgeIndividualPage: Locator;
    public payOnDeliveryBadgeIndividualPage: Locator;

    public productKeyFeatureBlock: Locator;
    public aboutThisItemBulletPoint: Locator;
    public technicalDetailsBlockIndividualPage: Locator;


    public clearButtonBy: Locator;







    constructor(page: Page) {

        this.page = page;




        this.listOfFilterNameInLeftNav =
            page.locator("//div[@id='s-refinements']//span[@class='a-size-base a-color-base puis-bold-weight-text']");




            this.listBrandsOptionsByNew =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Brands']/parent::div/following-sibling ::ul//span[@class='a-size-base a-color-base']");


        this.listBrandsOptionsByOld =
            page.locator("//ul[@id='filter-p_123']//span[@class='a-size-base a-color-base']");




        this.listDisplayTypeOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Display Type']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");


        this.listBatteryCapacityOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Capacity']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");

        this.listBatteryPowerOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Power']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");

        this.listBatteryChargeTimeOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Charge Time']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");

        this.listDiscountOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Discount']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");


        this.listBatteryLifeOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Life']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");




        this.listDeliveryDayOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Delivery Day']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");


        this.listMobilePhonePrimaryCameraResolutionOptionsBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Rear Camera Photo Sensor Resolution']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']");




        this.getItByTomorrowUnderDeliveryDayFilterBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Delivery Day']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='Get It by Tomorrow']");


        this.getItInTwoDaysUnderDeliveryDayFilterBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Delivery Day']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='Get It in 2 Days']");


        this.eligibleForFreeDelivery =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Eligible for Free Delivery']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='Free Shipping']");


        this.getItTodayUnderDeliveryDayFilterBy =
            page.locator("//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Delivery Day']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='Get It Today']");


        this.seeMoreButtonUnderOperatingSystemFilter =
            page.locator("//a[@aria-label='See more, Operating System']");


        this.seeMoreButtonUnderBrandFilter =
            page.locator("//a[@aria-label='See more, Brands']");



        // Every product card of the results, without the sponsored ones (sponsored cards ignore filters).
        this.listOrganicProductCardsBy =
            page.locator('div[data-component-type="s-search-result"]:not(:has(a[href*="sspa"]))');

        // The title inside each of those cards.
        this.listOrganicCardTitlesBy =
            this.getTitleInCard(this.listOrganicProductCardsBy);


        // The two price sliders. Their ids hold a "/", so they are matched as an attribute. aria-valuetext holds the price, "₹26,000".
        this.priceMinSliderButton =
            page.locator("[id='p_36/range-slider_slider-item_lower-bound-slider']");


        this.priceMaxSliderButton =
            page.locator("[id='p_36/range-slider_slider-item_upper-bound-slider']");


        // The price ranges Amazon offers for this search ("₹20,000 - ₹25,000"). The link inside the list item applies the range.
        this.pricePresetLinksBy =
            page.locator("li[id^='p_36/dynamic-picker'] a");

        // The "Reset price range" text under the price slider, shown once a range is applied (it replaced the "Clear" link, which this group no longer has).
        // Only the one inside the price section counts.
        this.priceClearLinkBy =
            page.locator("#priceRefinements").getByText("Reset price range", { exact: true });

        // On a product page: the product's title. A block page or a page that has not loaded has none.
        this.productTitleIndividualPage =
            page.locator("#productTitle");

        // On a product page: the notice next to the price when the product cannot be delivered to the chosen location. Such a page has no
        // Pay on Delivery card, whatever the filter says.
        this.cannotShipIndividualPage =
            page.getByText(/cannot be shipped to your selected delivery location/i);

        // On a product page: the star rating, its title reads "4.2 out of 5 stars".
        this.ratingIndividualPage =
            page.locator("#acrPopover");










        this.productNameListingPageBy =
            page.locator("//div[@data-cy='title-recipe']");


        this.productNameIndividualPage =
            page.locator("//span[@id='productTitle']");

        // The seller of the main offer, in the buy box ("Sold by" or "Shipper / Seller").
        this.sellerNameIndividualPage =
            page.locator("#sellerProfileTriggerId");

        // Some products show no seller in the buy box. The sellers are then in the "all offers" panel (found with codegen).
        this.seeAllBuyingOptionsIndividualPage =
            page.getByRole("link", { name: "See All Buying Options" });

        // On a page that has a buy box seller, the link to the other offers reads "New (19) from ₹13,355...".
        this.otherOffersLinkIndividualPage =
            page.locator("#aod-ingress-link");

        // The seller name of each offer in that panel.
        this.offerSellersIndividualPage =
            page.locator("#aod-offer-soldBy a");

        // The panel's own count of offers ("14 other options", "3 options"). Same ids as in the Java twin: UNVERIFIED here, not run live.
        this.offerCountTextIndividualPage =
            page.locator("#aod-filter-offer-count-string, #aod-total-offer-count");

        // The icon cards under the price on a product page. Each is a div with its own id; its text is the label.
        this.topBrandBadgeIndividualPage =
            page.locator("#TOP_BRAND");
        this.payOnDeliveryBadgeIndividualPage =
            page.locator("#PAY_ON_DELIVERY");


        this.productKeyFeatureBlock =
            page.locator("//div[@id='productOverview_feature_div']");

           

        this.aboutThisItemBulletPoint =
            page.locator("//div[@id='feature-bullets']");


        this.technicalDetailsBlockIndividualPage =
            page.locator("//div[@id='prodDetails']");




        this.clearButtonBy =
            page.locator("//span[@class='a-size-base a-color-base' and text()='Clear']");






            















    }



    // All the options listed under a filter heading in the left navigation, for example "HDD Size".
    public getFilterOptionsByHeading(heading: string): Locator {
        return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='${heading}']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base']`);
    }


    // A filter in the left navigation is a group named by its heading ("Brands", "Discount", "Customer Reviews", ...).
    // Its options are the links in the group. Once an option is applied the group also holds a "Clear" link, which is not an option.
    public getFilterGroupByHeading(heading: string): Locator {
        return this.page.getByRole("group", { name: heading, exact: true });
    }

    // A few filters have a heading, but their group in the page has no name of that heading, so the group above finds nothing.
    // For those, this says where their option links are and which container holds their "Clear" link (found by looking at the page).
    private readonly filtersWithoutNamedGroup: Record<string, { options: string; container: string }> = {
        "eligible for free delivery": { options: "li[id^='p_n_free_shipping_eligible'] a", container: "#deliveryRefinements" },
    };

    public getFilterLinksByHeading(heading: string): Locator {
        const unnamed = this.filtersWithoutNamedGroup[heading.toLowerCase()];
        if (unnamed) {
            return this.page.locator(unnamed.options);
        }
        return this.getFilterGroupByHeading(heading).getByRole("link").filter({ hasNotText: /^Clear$/ });
    }

    public getClearLinkByHeading(heading: string): Locator {
        const unnamed = this.filtersWithoutNamedGroup[heading.toLowerCase()];
        const container: Locator = unnamed ? this.page.locator(unnamed.container) : this.getFilterGroupByHeading(heading);
        return container.getByRole("link", { name: "Clear", exact: true });
    }


    // A Delivery Day option once it is applied. The Delivery Day block has no named group (its "Clear" link is not found by heading), but its
    // list is named "Delivery Day", and Amazon renames the link of an applied option from "Apply the filter X to narrow results" to
    // "Remove the filter X to expand results" (seen in the page snapshot of a live run, 2026-12-11).
    public getAppliedDeliveryDayOption(option: string): Locator {
        return this.page.getByRole("list", { name: "Delivery Day", exact: true }).getByRole("link", { name: `Remove the filter ${option}` });
    }


    public getFilterByTypeAndName(filterName: string, filterOption: string): Locator {
  // console.log(`Within getFilterByTypeAndName method`);  (no information, and it printed on every locator build)

  switch (filterName.toLowerCase()) {
    case "processorspeed":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Processor Speed']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "storagecapacity":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Storage Capacity']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "brands":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Brands']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "batterycapacity":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Capacity']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);
    case "batterypower":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Power']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);
    case "batterychargetime":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Charge Time']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);
    case "batterylife":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Life']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "displaysize":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Display Size']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "displaytype":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Display Type']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "operatingsystem":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Operating System']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "mobilephoneprimarycameraresolution":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Rear Camera Photo Sensor Resolution']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "discount":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Discount']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "operating system version":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Operating System Version']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "brandsold":
      return this.page.locator(`//ul[@id='filter-p_123']//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "screensize":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Screen Size']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    default:
      // Any other name is taken as the filter heading itself, as shown in the left navigation (for example "HDD Size").
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='${filterName}']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);
  }
}


    public getAppliedFilterByTypeAndName(filterName: string, filterOption: string): Locator {
  // console.log(`Within getAppliedFilterByTypeAndName method`);  (no information, and it printed on every locator build)

  switch (filterName.toLowerCase()) {
    case "processorspeed":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Processor Speed']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "storagecapacity":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Storage Capacity']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "brands":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Brands']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "batterycapacity":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Capacity']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);
    case "batterypower":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Power']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);
    case "batterychargetime":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Charge Time']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);
    case "batterylife":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Battery Life']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "displaysize":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Display Size']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "displaytype":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Display Type']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "operatingsystem":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Operating System']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "mobilephoneprimarycameraresolution":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Rear Camera Photo Sensor Resolution']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "discount":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Discount']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "operating system version":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Operating System Version']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    case "brandsold":
      return this.page.locator(`//ul[@id='filter-p_123']//span[@class='a-size-base a-color-base' and text()='${filterOption}']`);

    case "screensize":
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='Screen Size']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);

    default:
      // Same as above: the name is the heading itself.
      return this.page.locator(`//span[@class='a-size-base a-color-base puis-bold-weight-text' and text()='${filterName}']/parent::div/following-sibling::ul//span[@class='a-size-base a-color-base a-text-bold' and text()='${filterOption}']`);
  }
}


    public getMoreButtonByFilterTypeAndName(
        filterName: string
    ): Locator {

        switch (filterName.toLowerCase()) {

            case "brands":
                return this.seeMoreButtonUnderBrandFilter;

            case "operatingsystem":
                return this.seeMoreButtonUnderOperatingSystemFilter;

            default:
                throw new Error(`Unknown filter type: ${filterName}`);
        }
    }



    public getDeliveryDayFilterByName(
        filterName: string
    ): string {

        switch (filterName) {

            case "verifyingGetItByTomorrowFilterFunctionality":
                return "Get It by Tomorrow";

            case "verifyingGetItIn2DaysFilterFunctionality":
                return "Get It in 2 Days";

            case "verifyingGetItByTodayFilterFunctionality":
                return "Get It By Today";

            case "verifyingFreeDeliveryFilterFunctionality":
                return "Eligible for Free Delivery";

            default:
                throw new Error(`Unknown filter type: ${filterName}`);
        }
    }



    public getProductByIndex(index: number): Locator {
        return this.productNameListingPageBy.nth(index);
    }

    // The heading of the filter group that has this option. For options whose heading changes with the search,
    // such as "Top Brands", which sits under "Cell Phone Brands" for a mobile search.
    public getHeadingOfOption(option: string): Locator {
        // By role, like the other filters: the innermost group that holds a link to the option, and the heading inside it. (The old way found
        // the heading by a CSS class, which Amazon can rename.)
        return this.page.getByRole("group").filter({ has: this.page.getByRole("link", { name: option }) }).last().getByRole("heading").first();
    }

    // The "See more" button under a filter heading, for example "See more, Seller" (found by codegen as a button, not a link).
    // Only there while the list is collapsed.
    public getSeeMoreButtonByHeading(heading: string): Locator {
        return this.page.getByRole("button", { name: `See more, ${heading}` });
    }


    // ---- Inside one product card (pass a card from listOrganicProductCardsBy) ----

    public getTitleInCard(card: Locator): Locator {
        return card.locator("h2");
    }

    public getPriceInCard(card: Locator): Locator {
        return card.locator(".a-price .a-offscreen");
    }

    public getRatingInCard(card: Locator): Locator {
        return card.locator(".a-icon-alt");
    }

    // The printed discount, for example "(44% off)". Other "% off" texts on a card (bank offers, coupons) have no brackets.
    public getDiscountInCard(card: Locator): Locator {
        return card.getByText(/\(\d+% off\)/);
    }

    // Amazon's own words when a product cannot be bought from the listing: "Currently unavailable" (no offer at all)
    // or "No featured offers available" (offers exist, none is the main one).
    public getAvailabilityInCard(card: Locator): Locator {
        return card.getByText(/currently unavailable|no featured offers available/i);
    }

    // The struck-through M.R.P. of the main offer of a card, or "" when the main offer prints none (see mrpOfMainOffer).
    public async getMrpInCard(card: Locator): Promise<string> {
        const blocks: PriceBlock[] = await card.locator(".a-price").evaluateAll((elements) =>
            elements.map((element) => ({
                struck: element.classList.contains("a-text-price"),
                text: (element.querySelector(".a-offscreen")?.textContent ?? "").trim(),
            })));
        return mrpOfMainOffer(blocks);
    }

    // Every price block of one card, as the page prints it: the class of the block, the hidden "a-offscreen" texts and the visible text.
    // For finding out which block the M.R.P. was read from. Returns "" when the card is no longer on the page.
    public async readPriceBlocksOfCard(asin: string): Promise<string> {
        const card: Locator = this.listOrganicProductCardsBy.and(this.page.locator(`[data-asin="${asin}"]`)).first();
        if ((await card.count()) === 0) return "";
        const blocks = await card.locator(".a-price").evaluateAll((elements) =>
            elements.map((element) => ({
                class: element.className,
                offscreen: [...element.querySelectorAll(".a-offscreen")].map((hidden) => (hidden.textContent ?? "").trim()),
                visible: (element as HTMLElement).innerText.replace(/\s+/g, " ").trim(),
            })));
        return JSON.stringify(blocks);
    }

    // The delivery line of a card, for example "FREE delivery Thu, 12 Nov".
    public getDeliveryInCard(card: Locator): Locator {
        return card.locator('[data-cy="delivery-recipe"]');
    }

    // Reads every organic card on the listing as title, price, rating, discount, availability, delivery and the full card text.
    public async readCards(): Promise<Card[]> {
        const cards: Locator = this.listOrganicProductCardsBy;
        const cardCount: number = await cards.count();
        const result: Card[] = [];
        for (let position = 0; position < cardCount; position++) {
            const card: Locator = cards.nth(position);
            result.push({
                asin: (await card.getAttribute("data-asin")) ?? "",
                title: await this.textOf(this.getTitleInCard(card)),
                price: await this.textOf(this.getPriceInCard(card)),
                rating: await this.textOf(this.getRatingInCard(card)),
                discount: await this.textOf(this.getDiscountInCard(card)),
                availability: await this.textOf(this.getAvailabilityInCard(card)),
                delivery: await this.textOf(this.getDeliveryInCard(card)),
                mrp: await this.getMrpInCard(card),
                cardText: await this.textOf(card),
            });
        }
        return result;
    }

    // The text of the first element the locator finds, on one line, or "" when it finds none. Does not wait.
    public async textOf(locator: Locator): Promise<string> {
        const [text = ""] = await locator.allTextContents();
        return text.replace(/\s+/g, " ").trim();
    }






// The names of the filters in the left navigation (Brands, Storage Capacity, ...).
// Waits up to timeoutMs for the first one to appear, so a page that is still loading is not mistaken for
// a page that has no filters. Returns an empty list if none appears in time.
public async getFilterNames(timeoutMs: number = 10_000): Promise<string[]> {
  try {
    await this.listOfFilterNameInLeftNav.first().waitFor({ state: 'visible', timeout: timeoutMs });
  } catch {
    return [];
  }

  const names: string[] = await this.listOfFilterNameInLeftNav.allInnerTexts();
  return names.map((name) => name.trim()).filter((name) => name.length > 0);
}





}

export default ProductListingPage;