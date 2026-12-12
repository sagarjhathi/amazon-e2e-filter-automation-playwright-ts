# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AmazonAll.spec.ts >> Mobile: verifyingStorageCapacityFilterFunctionality 
- Location: tests/AmazonAll.spec.ts:142:52

# Error details

```
Error: Filter 'up to 3.9 gb' does not fit the product (Storage Capacity row says: 128 gb): apple iphone 16 128 gb: 5g mobile phone with camera control, a18 chip and a big 

expect(received).toBe(expected) // Object.is equality

Expected: "match"
Received: "mismatch"
```

```
Error: Filter 'up to 3.9 gb' does not fit the product (Storage Capacity row says: 512 gb): apple iphone 17 pro 512 gb: 15.93 cm (6.3″) display with promotion up to 120hz, 

expect(received).toBe(expected) // Object.is equality

Expected: "match"
Received: "mismatch"
```

```
Error: Filter 'up to 3.9 gb' does not fit the product (Storage Capacity row says: 512 gb): oneplus 15r | 16gb+512gb | charcoal black | world's first snapdragon® 8 gen 5 | 

expect(received).toBe(expected) // Object.is equality

Expected: "match"
Received: "mismatch"
```

```
Error: Filter 'up to 3.9 gb' does not fit the product (Storage Capacity row says: 2000 gb): iphone 18 pro max (2 tb) - burgundy

expect(received).toBe(expected) // Object.is equality

Expected: "match"
Received: "mismatch"
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - generic [ref=f4e2]:
    - navigation "Shortcuts menu" [ref=f4e3]:
      - heading "Skip to" [level=2] [ref=f4e4]
      - list "Skip to" [ref=f4e5]:
        - listitem [ref=f4e6]:
          - link "main content" [ref=f4e7] [cursor=pointer]:
            - /url: "#skippedLink"
            - text: Main content
        - listitem [ref=f4e8]:
          - link "Results" [ref=f4e9] [cursor=pointer]:
            - /url: .s-asin a:has(h2)
      - separator [aria-hidden] [ref=f4e10]
      - heading "Keyboard shortcuts" [level=2] [ref=f4e11]
      - list "Keyboard shortcuts" [ref=f4e12]:
        - listitem [ref=f4e13]:
          - link "Search, alt, forward slash" [ref=f4e14] [cursor=pointer]:
            - /url: javascript:void(0)
            - generic [aria-hidden] [ref=f4e15]:
              - generic [ref=f4e16]: Search
              - generic [ref=f4e17]:
                - generic [ref=f4e18]: alt
                - generic [ref=f4e19]: +
                - generic [ref=f4e20]: /
        - listitem [ref=f4e21]:
          - link "Cart, shift, alt, c" [ref=f4e22] [cursor=pointer]:
            - /url: javascript:void(0)
            - generic [aria-hidden] [ref=f4e23]:
              - generic [ref=f4e24]: Cart
              - generic [ref=f4e25]:
                - generic [ref=f4e26]: shift
                - generic [ref=f4e27]: +
                - generic [ref=f4e28]: alt
                - generic [ref=f4e29]: +
                - generic [ref=f4e30]: C
        - listitem [ref=f4e31]:
          - link "Home, shift, alt, h" [ref=f4e32] [cursor=pointer]:
            - /url: javascript:void(0)
            - generic [aria-hidden] [ref=f4e33]:
              - generic [ref=f4e34]: Home
              - generic [ref=f4e35]:
                - generic [ref=f4e36]: shift
                - generic [ref=f4e37]: +
                - generic [ref=f4e38]: alt
                - generic [ref=f4e39]: +
                - generic [ref=f4e40]: H
        - listitem [ref=f4e41]:
          - link "Your orders, shift, alt, o" [ref=f4e42] [cursor=pointer]:
            - /url: javascript:void(0)
            - generic [aria-hidden] [ref=f4e43]:
              - generic [ref=f4e44]: Orders
              - generic [ref=f4e45]:
                - generic [ref=f4e46]: shift
                - generic [ref=f4e47]: +
                - generic [ref=f4e48]: alt
                - generic [ref=f4e49]: +
                - generic [ref=f4e50]: O
        - listitem [ref=f4e51]:
          - button "Show/hide shortcuts, shift, alt, z" [ref=f4e52] [cursor=pointer]:
            - generic [aria-hidden] [ref=f4e53]:
              - generic [ref=f4e54]: Show/Hide shortcuts
              - generic [ref=f4e55]:
                - generic [ref=f4e56]: shift
                - generic [ref=f4e57]: +
                - generic [ref=f4e58]: alt
                - generic [ref=f4e59]: +
                - generic [ref=f4e60]: Z
      - generic [ref=f4e61]: To move between items, use your keyboard's up or down arrows.
    - banner [ref=f4e67]:
      - navigation "Primary" [ref=f4e68]:
        - generic [ref=f4e69]:
          - generic [ref=f4e70]:
            - link "Amazon.in" [ref=f4e72] [cursor=pointer]:
              - /url: /ref=nav_logo
              - generic: .in
            - button "Delivering to Mumbai 400001 Update location" [ref=f4e75] [cursor=pointer]:
              - generic [ref=f4e77]:
                - generic [ref=f4e78]: Delivering to Mumbai 400001
                - generic [ref=f4e79]: Update location
          - search [ref=f4e82]:
            - generic [ref=f4e85]:
              - generic [ref=f4e86]: All
              - combobox "Select the department you want to search in" [ref=f4e89] [cursor=pointer]:
                - option "All Categories" [selected]
                - option "Alexa Skills"
                - option "Amazon Devices"
                - option "Amazon Fashion"
                - option "Amazon Fresh Meat"
                - option "Amazon Pharmacy"
                - option "Appliances"
                - option "Apps & Games"
                - option "Audible Audiobooks"
                - option "Baby"
                - option "Beauty"
                - option "Books"
                - option "Car & Motorbike"
                - option "Clothing & Accessories"
                - option "Collectibles"
                - option "Computers & Accessories"
                - option "Deals"
                - option "Electronics"
                - option "Furniture"
                - option "Garden & Outdoors"
                - option "Gift Cards"
                - option "Grocery & Gourmet Foods"
                - option "Health & Personal Care"
                - option "Home & Kitchen"
                - option "Industrial & Scientific"
                - option "Jewellery"
                - option "Kindle Store"
                - option "Luggage & Bags"
                - option "Luxury Beauty"
                - option "Movies & TV Shows"
                - option "MP3 Music"
                - option "Music"
                - option "Musical Instruments"
                - option "Office Products"
                - option "Pet Supplies"
                - option "Prime Video"
                - option "Shoes & Handbags"
                - option "Software"
                - option "Sports, Fitness & Outdoors"
                - option "Subscribe & Save"
                - option "Tools & Home Improvement"
                - option "Toys & Games"
                - option "Under ₹500"
                - option "Video Games"
                - option "Watches"
            - searchbox "Search Amazon.in" [ref=f4e92]: Mobile
            - generic "Go" [ref=f4e95] [cursor=pointer]:
              - button "Go" [ref=f4e96]
          - generic [ref=f4e98]:
            - generic [ref=f4e99]:
              - link "Choose a language for shopping in Amazon India. The current selection is English (EN)." [ref=f4e100] [cursor=pointer]:
                - /url: /customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=topnav_lang
                - generic [ref=f4e103]:
                  - img "India" [ref=f4e104]
                  - generic [ref=f4e105]: EN
              - button "Expand to Change Language or Country" [ref=f4e106] [cursor=pointer]
            - generic [ref=f4e107]:
              - link "Hello, sign in Account & Lists" [ref=f4e108] [cursor=pointer]:
                - /url: https://www.amazon.in/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.in%2Fs%3Fk%3DMobile%26crid%3D3CY8G13NCS44Q%26sprefix%3Dmobile%252Caps%252C255%26ref%3Dnav_ya_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=inflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0
                - generic [ref=f4e109]: Hello, sign in
                - generic [ref=f4e111]: Account & Lists
              - button "Expand Account and Lists" [ref=f4e112] [cursor=pointer]
            - link "Returns & Orders" [ref=f4e113] [cursor=pointer]:
              - /url: /gp/css/order-history?ref_=nav_orders_first
              - generic [ref=f4e114]: Returns
              - generic [ref=f4e115]: "& Orders"
            - link "0 items in cart" [ref=f4e116] [cursor=pointer]:
              - /url: /gp/cart/view.html?ref_=nav_cart
              - generic [aria-hidden] [ref=f4e118]: "0"
              - generic [aria-hidden] [ref=f4e121]: Cart
        - generic [ref=f4e122]:
          - button "Open All Categories Menu" [ref=f4e124] [cursor=pointer]:
            - generic [ref=f4e126]: All
          - list [ref=f4e130]:
            - listitem [ref=f4e131]:
              - link "Amazon Pay" [ref=f4e133] [cursor=pointer]:
                - /url: /gp/sva/dashboard?ref_=nav_cs_apay
            - listitem [ref=f4e134]:
              - link "Mobiles" [ref=f4e136] [cursor=pointer]:
                - /url: /mobile-phones/b/?ie=UTF8&node=1389401031&ref_=nav_cs_mobiles
            - listitem [ref=f4e137]:
              - link "Today's Deals" [ref=f4e139] [cursor=pointer]:
                - /url: /deals?ref_=nav_cs_gb
            - listitem [ref=f4e140]:
              - link "Coupons" [ref=f4e142] [cursor=pointer]:
                - /url: /coupons?ref_=nav_cs_coupons
            - listitem [ref=f4e143]:
              - link "Flights" [ref=f4e145] [cursor=pointer]:
                - /url: /flights?ref_=nav_cs_apay_desktop_topnav_flights
            - listitem [ref=f4e146]:
              - link "Customer Service" [ref=f4e148] [cursor=pointer]:
                - /url: /gp/help/customer/display.html?nodeId=200507590&ref_=nav_cs_help
            - listitem [ref=f4e149]:
              - link "Bestsellers" [ref=f4e151] [cursor=pointer]:
                - /url: /gp/bestsellers/?ref_=nav_cs_bestsellers
            - listitem [ref=f4e152]:
              - link "New Releases" [ref=f4e154] [cursor=pointer]:
                - /url: /gp/new-releases/?ref_=nav_cs_newreleases
            - listitem [ref=f4e155]:
              - link "Fashion" [ref=f4e157] [cursor=pointer]:
                - /url: /gp/browse.html?node=6648217031&ref_=nav_cs_fashion
            - listitem [ref=f4e158]:
              - link "Electronics" [ref=f4e160] [cursor=pointer]:
                - /url: /electronics/b/?ie=UTF8&node=976419031&ref_=nav_cs_electronics
            - listitem [ref=f4e161]:
              - link "Computers" [ref=f4e163] [cursor=pointer]:
                - /url: /computers-and-accessories/b/?ie=UTF8&node=976392031&ref_=nav_cs_pc
            - listitem [ref=f4e164]:
              - link "Books" [ref=f4e166] [cursor=pointer]:
                - /url: /Books/b/?ie=UTF8&node=976389031&ref_=nav_cs_books
            - listitem [ref=f4e167]:
              - link "Kindle eBooks" [ref=f4e169] [cursor=pointer]:
                - /url: /Kindle-eBooks/b/?ie=UTF8&node=1634753031&ref_=nav_cs_kindle_books
            - listitem [ref=f4e170]:
              - link "Car & Motorbike" [ref=f4e172] [cursor=pointer]:
                - /url: /Car-Motorbike-Store/b/?ie=UTF8&node=4772060031&ref_=nav_cs_automotive
            - listitem [ref=f4e173]:
              - link "Home & Kitchen" [ref=f4e175] [cursor=pointer]:
                - /url: /Home-Kitchen/b/?ie=UTF8&node=976442031&ref_=nav_cs_home
            - listitem [ref=f4e176]:
              - link "Video Games" [ref=f4e178] [cursor=pointer]:
                - /url: /video-games/b/?ie=UTF8&node=976460031&ref_=nav_cs_video_games
            - listitem [ref=f4e179]:
              - link "Fresh Meat" [ref=f4e181] [cursor=pointer]:
                - /url: /freshmeat?ref_=nav_cs_fm
            - listitem [ref=f4e182]:
              - link "Grocery & Gourmet Foods" [ref=f4e184] [cursor=pointer]:
                - /url: /Gourmet-Specialty-Foods/b/?ie=UTF8&node=2454178031&ref_=nav_cs_grocery
            - listitem [ref=f4e185]:
              - link "Sports, Fitness & Outdoors" [ref=f4e187] [cursor=pointer]:
                - /url: /Sports/b/?ie=UTF8&node=1984443031&ref_=nav_cs_sports
            - listitem [ref=f4e188]:
              - link "Pet Supplies" [ref=f4e190] [cursor=pointer]:
                - /url: /Pet-Supplies/b/?ie=UTF8&node=2454181031&ref_=nav_cs_pets
            - listitem [ref=f4e191]:
              - link "Baby" [ref=f4e193] [cursor=pointer]:
                - /url: /Baby/b/?ie=UTF8&node=1571274031&ref_=nav_cs_baby
            - listitem [ref=f4e194]:
              - link "Gift Cards" [ref=f4e196] [cursor=pointer]:
                - /url: /gift-card-store/b/?ie=UTF8&node=3704982031&ref_=nav_cs_gc
            - listitem [ref=f4e197]:
              - link "Custom Products" [ref=f4e199] [cursor=pointer]:
                - /url: /Amazon-Custom/b/?ie=UTF8&node=32615889031&ref_=nav_cs_custom
            - listitem [ref=f4e200]:
              - link "Toys & Games" [ref=f4e202] [cursor=pointer]:
                - /url: /Toys-Games/b/?ie=UTF8&node=1350380031&ref_=nav_cs_toys
            - listitem [ref=f4e203]:
              - link "Audible" [ref=f4e205] [cursor=pointer]:
                - /url: /Audible-Books-and-Originals/b/?ie=UTF8&node=17941593031&ref_=nav_cs_audible
            - listitem [ref=f4e206]:
              - link "Home Improvement" [ref=f4e208] [cursor=pointer]:
                - /url: /Home-Improvement/b/?ie=UTF8&node=4286640031&ref_=nav_cs_hi
            - listitem [ref=f4e209]:
              - link "Subscribe & Save" [ref=f4e211] [cursor=pointer]:
                - /url: /auto-deliveries/landing?ref_=nav_cs_sns
            - listitem [ref=f4e212]:
              - link "Beauty & Personal Care" [ref=f4e214] [cursor=pointer]:
                - /url: /beauty/b/?ie=UTF8&node=1355016031&ref_=nav_cs_beauty
            - listitem [ref=f4e215]:
              - generic [ref=f4e216]:
                - link "Prime" [ref=f4e217] [cursor=pointer]:
                  - /url: /prime?ref_=nav_cs_primelink_nonmember
                - button "Prime Details" [ref=f4e218] [cursor=pointer]
            - listitem [ref=f4e219]:
              - link "AmazonBasics" [ref=f4e221] [cursor=pointer]:
                - /url: /b/?node=6637738031&ref_=nav_cs_amazonbasics
          - link [ref=f4e225] [cursor=pointer]:
            - /url: /gp/video/ssoredirect/?ie=UTF8&pvp=%2Fdetail%2Famzn1.dv.gti.74741fc7-d42b-4189-bebb-2735a371c05b%3Fref_%3Ddvm_crs_in_s_gw_swm_dk_np_nayinavi&ref_=nav_swm_dvm_crs_in_s_gw_swm_dk_np_nayinavi&pf_rd_p=cd2504f0-b111-4cdc-a427-e89bc8451442&pf_rd_s=nav-sitewide-msg&pf_rd_t=4201&pf_rd_i=navbar-4201&pf_rd_m=A21TJRUUN4KGV&pf_rd_r=EBB2CMYSQQRRKHS9MJQE
        - dialog [ref=f4e226]
    - generic [ref=f4e228]:
      - heading [level=1] [ref=f4e231]:
        - generic [ref=f4e232]:
          - heading "1-16 of over 60,000 results for \"Mobile\"" [level=2] [ref=f4e237]
          - generic [ref=f4e242]:
            - generic [aria-hidden] [ref=f4e243]: "Sort by:"
            - combobox "Sort by:" [ref=f4e244]:
              - option "Featured" [selected]
              - 'option "Price: Low to High"'
              - 'option "Price: High to Low"'
              - option "Avg. Customer Review"
              - option "Newest Arrivals"
              - option "Best Sellers"
            - generic [aria-hidden] [ref=f4e247] [cursor=pointer]: Sort by:Featured
      - generic [ref=f4e249]:
        - generic [ref=f4e251]:
          - generic [ref=f4e253]:
            - generic [ref=f4e257]:
              - link "Sponsored ad from Apple India. \"Feature stacked. Value packed.\" Shop Apple India." [ref=f4e258] [cursor=pointer]:
                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAF1kD1v01AUhtVWQAkgqgwtykaGDIWb3Dhu7BRZ1fVn3KZ2YscpyWLd2DeJVdd2fW8-2iErEhK_hoGVP8De34EYOqK0iAGJV2d4j845eo-eQrD7_cevu6fFV4ir908dz7P4M2NQ3qof7k9IEq38TuL1Fu8y5KzQLZwuxON9EgB1YagLQR2Yw4sUTqqjSXfpvOD4ZnVT9SocbbvyeBdp_bbmmG7xoPAsJPSSpVnxpWc5mmIbljnS1NKXrcLuZuJjNik-x1f4Nk2qUVJ6Q8dgnkSTiISAEpwHM5DhKQH18hOS-KZ1yNExYDNyRUIQpHFMAhalCfgTAgKchxRkOEoYyUGQJowkjHsrO8hSfcXudDSlb9qW67td5Jx1NF_V3LO-3S2fFLbg3v3Xn3f339TSAZ6zFNAM55cxATOKASMsj2j5dQNCCBuNFhT5RqvR5HZMyzneUbrKoV38oMpIyXQTCGgtXz9qitZyb2HyNvpHa3m6lntrGT2YaWlPmWor43QRoEi9ma94ifu8Xfi0PWMso8e12nK5rP6FVKMszQmtbcDUeL2u6LqKANfiVMCrAg_klo7AUUMR0ZEgiDonnjwc-DmZSK7sI9jkeVEULkRx5HCGwiPbAwhCgYNQaHvn-rDZquuoM6xkoZ-HfhbPwlxilRnFfpD7USjBSpz5mEYJlWRo9Aa9oSgL7x_sqdI21Efbabp9a7N5PSf5jXSejqOYbHoap0z6D-JKJOGMVvDm14_D83Yvvxx7ym_AZdkf&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2F4F1CFFDA-292D-4D74-B9FA-53C8A5778F28%3Fstore_ref%3DSB_A0644887W88ZR2GC4AOU-A0072007HUMFY691FALY%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0GQVQY8B7%2CB0GQVJCHGD%2CB0GQVL6STN%26lp_query%3DMobile%26lp_slot%3Dauto-sparkle-hsa-tetris%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
              - generic [ref=f4e259]:
                - generic [ref=f4e261]:
                  - link "Apple India" [ref=f4e263] [cursor=pointer]:
                    - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAF1kD1v01AUhtVWQAkgqgwtykaGDIWb3Dhu7BRZ1fVn3KZ2YscpyWLd2DeJVdd2fW8-2iErEhK_hoGVP8De34EYOqK0iAGJV2d4j845eo-eQrD7_cevu6fFV4ir908dz7P4M2NQ3qof7k9IEq38TuL1Fu8y5KzQLZwuxON9EgB1YagLQR2Yw4sUTqqjSXfpvOD4ZnVT9SocbbvyeBdp_bbmmG7xoPAsJPSSpVnxpWc5mmIbljnS1NKXrcLuZuJjNik-x1f4Nk2qUVJ6Q8dgnkSTiISAEpwHM5DhKQH18hOS-KZ1yNExYDNyRUIQpHFMAhalCfgTAgKchxRkOEoYyUGQJowkjHsrO8hSfcXudDSlb9qW67td5Jx1NF_V3LO-3S2fFLbg3v3Xn3f339TSAZ6zFNAM55cxATOKASMsj2j5dQNCCBuNFhT5RqvR5HZMyzneUbrKoV38oMpIyXQTCGgtXz9qitZyb2HyNvpHa3m6lntrGT2YaWlPmWor43QRoEi9ma94ifu8Xfi0PWMso8e12nK5rP6FVKMszQmtbcDUeL2u6LqKANfiVMCrAg_klo7AUUMR0ZEgiDonnjwc-DmZSK7sI9jkeVEULkRx5HCGwiPbAwhCgYNQaHvn-rDZquuoM6xkoZ-HfhbPwlxilRnFfpD7USjBSpz5mEYJlWRo9Aa9oSgL7x_sqdI21Efbabp9a7N5PSf5jXSejqOYbHoap0z6D-JKJOGMVvDm14_D83Yvvxx7ym_AZdkf&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2F4F1CFFDA-292D-4D74-B9FA-53C8A5778F28%3Fstore_ref%3DSB_A0644887W88ZR2GC4AOU-A0072007HUMFY691FALY%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0GQVQY8B7%2CB0GQVJCHGD%2CB0GQVL6STN%26lp_query%3DMobile%26lp_slot%3Dauto-sparkle-hsa-tetris%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_logo&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                    - img "Apple India" [ref=f4e265]
                  - generic [ref=f4e267]:
                    - link "Feature stacked. Value packed." [ref=f4e268] [cursor=pointer]:
                      - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAF1kD1v01AUhtVWQAkgqgwtykaGDIWb3Dhu7BRZ1fVn3KZ2YscpyWLd2DeJVdd2fW8-2iErEhK_hoGVP8De34EYOqK0iAGJV2d4j845eo-eQrD7_cevu6fFV4ir908dz7P4M2NQ3qof7k9IEq38TuL1Fu8y5KzQLZwuxON9EgB1YagLQR2Yw4sUTqqjSXfpvOD4ZnVT9SocbbvyeBdp_bbmmG7xoPAsJPSSpVnxpWc5mmIbljnS1NKXrcLuZuJjNik-x1f4Nk2qUVJ6Q8dgnkSTiISAEpwHM5DhKQH18hOS-KZ1yNExYDNyRUIQpHFMAhalCfgTAgKchxRkOEoYyUGQJowkjHsrO8hSfcXudDSlb9qW67td5Jx1NF_V3LO-3S2fFLbg3v3Xn3f339TSAZ6zFNAM55cxATOKASMsj2j5dQNCCBuNFhT5RqvR5HZMyzneUbrKoV38oMpIyXQTCGgtXz9qitZyb2HyNvpHa3m6lntrGT2YaWlPmWor43QRoEi9ma94ifu8Xfi0PWMso8e12nK5rP6FVKMszQmtbcDUeL2u6LqKANfiVMCrAg_klo7AUUMR0ZEgiDonnjwc-DmZSK7sI9jkeVEULkRx5HCGwiPbAwhCgYNQaHvn-rDZquuoM6xkoZ-HfhbPwlxilRnFfpD7USjBSpz5mEYJlWRo9Aa9oSgL7x_sqdI21Efbabp9a7N5PSf5jXSejqOYbHoap0z6D-JKJOGMVvDm14_D83Yvvxx7ym_AZdkf&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2F4F1CFFDA-292D-4D74-B9FA-53C8A5778F28%3Fstore_ref%3DSB_A0644887W88ZR2GC4AOU-A0072007HUMFY691FALY%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0GQVQY8B7%2CB0GQVJCHGD%2CB0GQVL6STN%26lp_query%3DMobile%26lp_slot%3Dauto-sparkle-hsa-tetris%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_hl&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                    - generic [ref=f4e271]:
                      - button "Leave feedback on Sponsored ad" [ref=f4e275] [cursor=pointer]: Sponsored
                      - generic [ref=f4e277]: "|"
                      - generic [ref=f4e278]: Top 10 best-selling brand in this category
                      - generic [ref=f4e279]: "|"
                      - link "Shop Apple India" [ref=f4e281] [cursor=pointer]:
                        - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAF1kD1v01AUhtVWQAkgqgwtykaGDIWb3Dhu7BRZ1fVn3KZ2YscpyWLd2DeJVdd2fW8-2iErEhK_hoGVP8De34EYOqK0iAGJV2d4j845eo-eQrD7_cevu6fFV4ir908dz7P4M2NQ3qof7k9IEq38TuL1Fu8y5KzQLZwuxON9EgB1YagLQR2Yw4sUTqqjSXfpvOD4ZnVT9SocbbvyeBdp_bbmmG7xoPAsJPSSpVnxpWc5mmIbljnS1NKXrcLuZuJjNik-x1f4Nk2qUVJ6Q8dgnkSTiISAEpwHM5DhKQH18hOS-KZ1yNExYDNyRUIQpHFMAhalCfgTAgKchxRkOEoYyUGQJowkjHsrO8hSfcXudDSlb9qW67td5Jx1NF_V3LO-3S2fFLbg3v3Xn3f339TSAZ6zFNAM55cxATOKASMsj2j5dQNCCBuNFhT5RqvR5HZMyzneUbrKoV38oMpIyXQTCGgtXz9qitZyb2HyNvpHa3m6lntrGT2YaWlPmWor43QRoEi9ma94ifu8Xfi0PWMso8e12nK5rP6FVKMszQmtbcDUeL2u6LqKANfiVMCrAg_klo7AUUMR0ZEgiDonnjwc-DmZSK7sI9jkeVEULkRx5HCGwiPbAwhCgYNQaHvn-rDZquuoM6xkoZ-HfhbPwlxilRnFfpD7USjBSpz5mEYJlWRo9Aa9oSgL7x_sqdI21Efbabp9a7N5PSf5jXSejqOYbHoap0z6D-JKJOGMVvDm14_D83Yvvxx7ym_AZdkf&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2F4F1CFFDA-292D-4D74-B9FA-53C8A5778F28%3Fstore_ref%3DSB_A0644887W88ZR2GC4AOU-A0072007HUMFY691FALY%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0GQVQY8B7%2CB0GQVJCHGD%2CB0GQVL6STN%26lp_query%3DMobile%26lp_slot%3Dauto-sparkle-hsa-tetris%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_cta&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                        - generic [ref=f4e284]:
                          - text: Shop Apple
                          - generic [ref=f4e285]: India
                - group [ref=f4e288]:
                  - generic [ref=f4e290]:
                    - group [ref=f4e292]:
                      - list [ref=f4e293]:
                        - listitem [ref=f4e294]:
                          - generic [ref=f4e296]:
                            - link [aria-hidden] [ref=f4e297] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                            - link [ref=f4e299] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_img&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - 'img "Apple iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Soft Pink" [ref=f4e302]'
                            - generic [ref=f4e304]:
                              - link [aria-hidden] [ref=f4e305] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - 'link "Apple iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Soft Pink" [ref=f4e308] [cursor=pointer]':
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_title&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - link "Rated 4.3 out of 5 stars by 274 reviews. Go to review section." [ref=f4e311] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_rating&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6#customerReviews
                                - generic [ref=f4e312]:
                                  - generic [ref=f4e313]: "4.3"
                                  - generic [ref=f4e314]: 4.3 out of 5 stars.
                                  - generic [ref=f4e316]: (274)
                              - link "₹74,990.00" [ref=f4e318] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOHAdZlf9I3QQ7cX5KsljX9vWPktqu740TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6Fa_87fvP20fV5zLHzi7s-dzkh4NFvcQ2TwKcxHtnlMwnxetMtvfyDQyLXv8Ee0ArBlohaAtjeZnCoLUKxjv7Kcd3W_dhW3D1YKq4ZVmfneu2Ma2eVh77mKxpmlWfzU1bV62Baax0rfaxVCnfGwfRoPoEXaGbNGnFSe0lccE2iYMY-4BglHsRyFCIAVt_iBPHMJsccQGN8BX2gZduNtijcZqAvyPAQ7lPQIbihOIceGlCcUK5V4otm5qjWqORrs4My5w607FsD0e6o-nT4cwa188qJXh89-XH7d1XrXaKtjQFJEP5eoNBRBCgmOYxqb9oQwhhuy3CHt8W213uyDDt_pE6VptW9Y2myGr21gCCfFCu_xDKB2VSGLwl_8dBCQ_K5KDIv0tYO1ZDfT-4KDw51j5s97zEfS5VPpUiSjPSZ5jdbtf6dxITZgzaMT6jwMFkMVn2FOEs853cd7JN5OcSbUQEOV7uxL4EG9exL7GCKECB6wjdBsklFrBA5Fns4o4IfK7jAl70IXA5lgcs53kdt9v1RBg0YgllpIFyHEjvl-_OJ_nanau_AGGFsro&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVQY8B7%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_0_price&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                                - generic [ref=f4e320]:
                                  - generic [ref=f4e321]: ₹74,990.00
                                  - generic [aria-hidden] [ref=f4e322]:
                                    - text: ₹
                                    - generic [ref=f4e323]:
                                      - text: 74,990
                                      - generic [ref=f4e324]: .
                                    - text: "00"
                              - generic [ref=f4e325]: "M.R.P: ₹79,900.00"
                        - listitem [ref=f4e328]:
                          - generic [ref=f4e330]:
                            - link [aria-hidden] [ref=f4e331] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                            - link [ref=f4e333] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_img&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - 'img "Apple iPhone 17e 512 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Black" [ref=f4e336]'
                            - generic [ref=f4e338]:
                              - link [aria-hidden] [ref=f4e339] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - 'link "Apple iPhone 17e 512 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Black" [ref=f4e342] [cursor=pointer]':
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_title&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - link "Rated 4.3 out of 5 stars by 274 reviews. Go to review section." [ref=f4e345] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_rating&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6#customerReviews
                                - generic [ref=f4e346]:
                                  - generic [ref=f4e347]: "4.3"
                                  - generic [ref=f4e348]: 4.3 out of 5 stars.
                                  - generic [ref=f4e350]: (274)
                              - link "₹96,990.00" [ref=f4e352] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbXztOXAdZlf9wnAQncX5Ks1jX19c_Smq79o0TOuQNmJB4EQZWXoC9z4EYOqICYuDTGY70DUc6FVz-9v3n7aPqc5lj5wN7sbD4obGsl9jmiU_iaO-M4sW0eJ3K9l6-gUFx1jshGGiFoRWCtjQvLxLot1b-ZGc_5fhu6z5sC64ezBS3LOvzvm6bs-pp5bFH8jVN0uqzhWXr6tiwzJWu1T6WKuV74yDqV5-gK3STxK0orr3MXbCNIz8iHsgJynAIUhQQwNYfktgxrSaXu4CG5Ip4ACebDcE0SmLwdwRglHk5SFEUU5IBnMSUxJR7pdiypTnqeDTS1bk5tmbObCLbw5HuaPpsOB9P6ueVEjy--_Lj9u6rVjtFW5qAPEXZekNAmCNACc2ivP6iDSGE7bYIz_i22O5yR6Zl947UidocV99oiqymb00gyAfl-g-BfFCmhcmP5f84KMFBmR4U-XcJasdqoO-NQYHlSPuw3fMS97lU-VQKKU3zHsPsdrvWv5OYIGXQjvEYBRrT5UDtG9p56jmZ56Sb0Msk2ghz5ODMiTwJNq4jT2IFUYAC1xG6jTyTWMABkWeJSzoi8LiOC3jRg8DlWB6wHMYdt9vFIvQbkYTSvIEy4kvvL9_1p9naXai_AGOkssA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVJCHGD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_1_price&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                                - generic [ref=f4e354]:
                                  - generic [ref=f4e355]: ₹96,990.00
                                  - generic [aria-hidden] [ref=f4e356]:
                                    - text: ₹
                                    - generic [ref=f4e357]:
                                      - text: 96,990
                                      - generic [ref=f4e358]: .
                                    - text: "00"
                              - generic [ref=f4e359]: "M.R.P: ₹1,04,900.00"
                        - listitem [aria-hidden] [ref=f4e362]:
                          - generic [ref=f4e364]:
                            - link [aria-hidden] [ref=f4e365] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                            - link [ref=f4e367] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_img&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                            - generic [ref=f4e372]:
                              - link [aria-hidden] [ref=f4e373] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_bkgd&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                              - link [ref=f4e376] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_title&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                                - generic [ref=f4e377]: "Apple iPhone 17e 256 GB: 15.40 cm (6.1″) Super Retina XDR Display, A19 Chip, All-Day Battery Life, 48MP Fusion Camera, 256GB Starting Storage; Black"
                              - link [ref=f4e379] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_rating&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6#customerReviews
                                - generic [ref=f4e380]:
                                  - generic [ref=f4e381]: "4.3"
                                  - generic [ref=f4e382]: 4.3 out of 5 stars.
                                  - generic [ref=f4e384]: (274)
                              - link [ref=f4e386] [cursor=pointer]:
                                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdkL1u01AAhRUqIAQQVYYWZSNDhqAbX__EroOsyn-kboKd2ElKs1jX9vWPktqufeOEDnkDJiRehIGVF2DvcyCGjqiAGPh0hiN9w5FOw69_-_7z9lHzuczQs3N7Pje50XDRrtHdoxCnyc4dp_Np9TqX7Z18A6PqZHCEfaBVQ60StIVxeZHBsLcMJ1v7KcPxvfvQPbh84CheXdZnZ7ptOM3jxuMAlyuS5c1nc9PWVWtoGktda32sNer3xkUkbD5BV-gmS3tJ2npZemCTJmGCA1BiVPgxyFGEAd1-iFPXMLtM6QES4yscAD9br7FPkiwFf0eAj4qgBDlKUoIL4GcpwSlhXim2bGquao3HujozLNNxnYlsj8a6q-nOaGZN2qeNGjy8-_Lj9u6r1jpGG5KBMkfFao1BXCJAMCmSsv2ChRBClhXhCceKLM8cGKY9OFAnatdqvtEUWc3fGkCQ98r1HyJ5r0wrg7Pk_9gr0V6Z7hX5d4lah2qk74bnlS8n2ofNjpOYz7XGp1pMSF4OKGq73fb-nURFOYW2VEApcDhdjHlnZp7mgVsEbr6Og0IinbhErl-4SSDBznUSSLQgClBg-gLfKQuJBiwQORp7uC-CgOl7gBMDCDyG5gDN-H7f43lfhGEnkVBedlCBQ-n95buzabHy5uovbZiy2A&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0GQVL6STN%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-941ebe59-d25b-49d0-b214-12cc5b66c90f%26i%3Daps%26aref%3DXYMHQrkbUC&ref_=sbx_s_sparkle_sbtcd_asin_2_price&pd_rd_w=7R7Xs&content-id=amzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1%3Aamzn1.sym.7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_p=7b6188a8-103f-4f88-b43a-19aba06e30c1&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ooI71&pd_rd_r=3f594d6a-fa3a-40da-aec9-f1ac6e7ea0a6
                                - generic [ref=f4e388]:
                                  - generic [ref=f4e389]: ₹74,990.00
                                  - generic [aria-hidden] [ref=f4e390]:
                                    - text: ₹
                                    - generic [ref=f4e391]:
                                      - text: 74,990
                                      - generic [ref=f4e392]: .
                                    - text: "00"
                              - generic [ref=f4e393]: "M.R.P: ₹79,900.00"
                    - button "Next page" [ref=f4e397] [cursor=pointer]
            - generic [ref=f4e402]:
              - generic [ref=f4e405]:
                - heading "Results" [level=2] [ref=f4e406]
                - generic [ref=f4e407]: Check each product page for other buying options.
              - generic:
                - list
            - listitem [ref=f4e408]:
              - generic [ref=f4e414]:
                - generic [ref=f4e416]:
                  - generic "Amazon's Choice" [ref=f4e419]:
                    - group "Amazon's Choice for \"Mobile\"" [ref=f4e422]:
                      - generic [ref=f4e424]: Amazon's Choice
                  - link [aria-hidden] [ref=f4e428] [cursor=pointer]:
                    - /url: /realme-Lite-Smartphone-Storage-Beach/dp/B0GRBH8916/ref=sr_1_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-1
                - generic [ref=f4e433]:
                  - link [ref=f4e435] [cursor=pointer]:
                    - /url: /realme-Lite-Smartphone-Storage-Beach/dp/B0GRBH8916/ref=sr_1_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-1
                    - heading "realme P4 Lite (Beach Gold, 4GB, 64GB) | 13MP Camera | 6.74\" 90Hz Display | T7250 Processor | 6300mAh Battery | 15W Charging" [level=2] [ref=f4e436]
                  - generic [ref=f4e437]:
                    - generic [ref=f4e438]:
                      - text: "4.0"
                      - button "4.0 out of 5 stars, rating details" [ref=f4e440] [cursor=pointer]:
                        - generic [ref=f4e442]: 4.0 out of 5 stars
                      - link "36 ratings" [ref=f4e444] [cursor=pointer]:
                        - /url: /realme-Lite-Smartphone-Storage-Beach/dp/B0GRBH8916/ref=sr_1_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-1#customerReviews
                        - text: (36)
                    - generic [ref=f4e445]: 1K+ bought in past month
                  - generic [ref=f4e448]:
                    - generic [ref=f4e449]:
                      - generic [ref=f4e451]:
                        - generic [ref=f4e452]: Price, product page
                        - 'link "₹11,999 M.R.P: ₹24,999 M.R.P: ₹24,999" [ref=f4e453] [cursor=pointer]':
                          - /url: /realme-Lite-Smartphone-Storage-Beach/dp/B0GRBH8916/ref=sr_1_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-1
                          - generic [ref=f4e454]:
                            - generic [ref=f4e455]: ₹11,999
                            - generic [aria-hidden] [ref=f4e456]: ₹11,999
                          - generic [ref=f4e457]: "M.R.P: ₹24,999"
                          - generic [ref=f4e458]:
                            - text: "M.R.P:"
                            - generic [ref=f4e459]:
                              - generic [ref=f4e460]: ₹24,999
                              - text: ₹24,999
                        - text: (52% off)
                      - generic [ref=f4e461]: Up to 5% back with Amazon Pay ICICI card
                    - generic [ref=f4e466]: FREE delivery Wed, 16 Dec
                    - generic [ref=f4e484] [cursor=pointer]:
                      - button "Add to cart" [ref=f4e485]
                      - generic [aria-hidden] [ref=f4e486]: Add to cart
            - listitem [ref=f4e489]:
              - generic [ref=f4e495]:
                - link [aria-hidden] [ref=f4e501] [cursor=pointer]:
                  - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRM9NQ7/ref=sr_1_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2
                - generic [ref=f4e506]:
                  - link [ref=f4e508] [cursor=pointer]:
                    - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRM9NQ7/ref=sr_1_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2
                    - heading "realme narzo 100 Lite 5G (Thunder Black,4GB+64GB) | 7000mAh Titan Battery | 4 Years, Zero Lag | 144 Hz Ultra Smooth Display | 6 nm Octa-core 5G Chipset | Color Pop Design | VC Cooling" [level=2] [ref=f4e509]
                  - generic [ref=f4e510]:
                    - generic [ref=f4e511]:
                      - text: "3.9"
                      - button "3.9 out of 5 stars, rating details" [ref=f4e513] [cursor=pointer]:
                        - generic [ref=f4e515]: 3.9 out of 5 stars
                      - link "466 ratings" [ref=f4e517] [cursor=pointer]:
                        - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRM9NQ7/ref=sr_1_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2#customerReviews
                        - text: (466)
                    - generic [ref=f4e518]: 500+ bought in past month
                  - generic [ref=f4e521]:
                    - generic [ref=f4e522]:
                      - generic [ref=f4e524]:
                        - generic [ref=f4e525]: Price, product page
                        - 'link "₹15,999 M.R.P: ₹24,999 M.R.P: ₹24,999" [ref=f4e526] [cursor=pointer]':
                          - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRM9NQ7/ref=sr_1_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2
                          - generic [ref=f4e527]:
                            - generic [ref=f4e528]: ₹15,999
                            - generic [aria-hidden] [ref=f4e529]: ₹15,999
                          - generic [ref=f4e530]: "M.R.P: ₹24,999"
                          - generic [ref=f4e531]:
                            - text: "M.R.P:"
                            - generic [ref=f4e532]:
                              - generic [ref=f4e533]: ₹24,999
                              - text: ₹24,999
                        - text: (36% off)
                      - generic [ref=f4e534]: Up to 5% back with Amazon Pay ICICI card
                    - generic [ref=f4e541]:
                      - generic [ref=f4e542]: FREE delivery Mon, 14 Dec
                      - generic [ref=f4e544]: Or fastest delivery Tomorrow 8 am - 12 pm
                    - generic [ref=f4e559] [cursor=pointer]:
                      - button "Add to cart" [ref=f4e560]
                      - generic [aria-hidden] [ref=f4e561]: Add to cart
                    - group "colours available" [ref=f4e563]:
                      - list [ref=f4e564]:
                        - generic [ref=f4e565]:
                          - listitem:
                            - link "Thunder Black":
                              - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRM9NQ7/ref=cs_sr_dp_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2
                              - generic [ref=f4e566] [cursor=pointer]
                        - generic [ref=f4e568]:
                          - listitem:
                            - link "Frost Silver":
                              - /url: /realme-Thunder-7000mAh-Battery-Octa-core/dp/B0GTRXVQ8N/ref=cs_sr_dp_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-2
                              - generic [ref=f4e569] [cursor=pointer]
            - listitem [ref=f4e573]:
              - generic [ref=f4e579]:
                - link [aria-hidden] [ref=f4e585] [cursor=pointer]:
                  - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H6HY2C29/ref=sr_1_3?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3
                - generic [ref=f4e590]:
                  - link [ref=f4e592] [cursor=pointer]:
                    - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H6HY2C29/ref=sr_1_3?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3
                    - 'heading "realme narzo 80 Lite 4G (See Blue,4GB+64GB) 2026 | 6300mAh Segment''s Biggest Battery | 7.94mm Slim Design | 300% Ultra Volume | Pulse Light: 9 Colors, 5 Glow Modes | Ai Assist" [level=2] [ref=f4e593]'
                  - generic [ref=f4e594]:
                    - generic [ref=f4e595]:
                      - text: "4.1"
                      - button "4.1 out of 5 stars, rating details" [ref=f4e597] [cursor=pointer]:
                        - generic [ref=f4e599]: 4.1 out of 5 stars
                      - link "2,551 ratings" [ref=f4e601] [cursor=pointer]:
                        - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H6HY2C29/ref=sr_1_3?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3#customerReviews
                        - text: (2.5K)
                    - generic [ref=f4e602]: 3K+ bought in past month
                  - generic [ref=f4e605]:
                    - generic [ref=f4e606]:
                      - generic [ref=f4e608]:
                        - generic [ref=f4e609]: Price, product page
                        - 'link "₹13,999 M.R.P: ₹16,999 M.R.P: ₹16,999" [ref=f4e610] [cursor=pointer]':
                          - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H6HY2C29/ref=sr_1_3?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3
                          - generic [ref=f4e611]:
                            - generic [ref=f4e612]: ₹13,999
                            - generic [aria-hidden] [ref=f4e613]: ₹13,999
                          - generic [ref=f4e614]: "M.R.P: ₹16,999"
                          - generic [ref=f4e615]:
                            - text: "M.R.P:"
                            - generic [ref=f4e616]:
                              - generic [ref=f4e617]: ₹16,999
                              - text: ₹16,999
                        - text: (18% off)
                      - generic [ref=f4e618]: Up to 5% back with Amazon Pay ICICI card
                    - generic [ref=f4e625]:
                      - generic [ref=f4e626]: FREE delivery Mon, 14 Dec
                      - generic [ref=f4e628]: Or fastest delivery Tomorrow, 13 Dec
                    - generic [ref=f4e643] [cursor=pointer]:
                      - button "Add to cart" [ref=f4e644]
                      - generic [aria-hidden] [ref=f4e645]: Add to cart
                    - group "colours available" [ref=f4e647]:
                      - list [ref=f4e648]:
                        - generic [ref=f4e649]:
                          - listitem:
                            - link "See Blue":
                              - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H6HY2C29/ref=cs_sr_dp_1?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3
                              - generic [ref=f4e650] [cursor=pointer]
                        - generic [ref=f4e652]:
                          - listitem:
                            - link "Obsidian Black 2026":
                              - /url: /realme-6300mAh-Segments-Biggest-Battery/dp/B0H1BMBX9R/ref=cs_sr_dp_2?crid=3CY8G13NCS44Q&dib=eyJ2IjoiMSJ9.5pQSJWv6ZYTWw0AmHzd-q6yQBROR_cyf7qY_fZJWyWbq4cxMwxVpi8qjFZjQM9h7o6lAhybhWMOrrgmP1qn1CJfLRPNafp7saIxiuQo9Y4OepNancvUnRk02mhf1gef9xh1Ib2RX8Kf1HCQdeIR2ChiDrWiPGmEwdbcCmQ30znBT_RD3pVeEAPTP4IIK4_-mpaxXFGkWfe_xw_egurXy9iuu1jy-sQgDuQDgcofsw6M.ejj7NFfb3NvhpuBDiVYN0AWHSblXgeEmBmTh0SPQH6I&dib_tag=se&keywords=Mobile&qid=1797072576&sprefix=mobile%2Caps%2C255&sr=8-3
                              - generic [ref=f4e653] [cursor=pointer]
            - generic [ref=f4e659]:
              - link "Sponsored ad from Ringke. \"Ringke mobile cases & covers.\" Shop Ringke." [ref=f4e660] [cursor=pointer]:
                - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdUMtu00AUVVsBJbyqLIoUdkFkUTHJeOw8XGShGT8Sp8F5B5rNyLEntoVrux63SbvIll9gzSeAxBqJNSs2fANrPgAlKUhwdBfnPs595Zz9L99-_bidf4CRMGoPxmNLOmlOijvC0eGcRcGSXmmtM2--8G0riKd9wzk-rI88PlsmKrhmrTloeEj1_L43uIekWnltQhlOd4dkto_1UUsfmMP849wdl_G3WZzk74-tga52m5Y51bXCx53c05sM5cxOHZ8mLHXi0M4YDaIwiBidZfP8XfvMvo6jchAVnvAZcEKb88ABWwnYFoJEKN5iETWtoyqfgcxnZ8wFThyGzMmCOAKXCNzMAo6duhwkdhBlLAVOHGUsytAzMsCWRtVup6OrI7NrDalpdUxLpx1zolNNH56Mur1iLbcDD95___Du51et8PBPy-0SxUcIQgGKEDVQTahJAtozrcHxntpTj7r5FxrBamKYoI5X5HwLD69I_9KUuvg_rIi3Iv0VwRviFQ5UT18225cODrSri6WkoM-7uU-7fpYl_LhSWSwW5b9fqvAsThmvJLbHKhgTVdMNEch1DIFEDBkQEWNQM2RUr2NSQwS-3AhoyubKkFAMRVmoIkHQJ6OGpCJy-lrtAQyRLFTlmliVdPWNiuvNdvuklLg0dWkS-m6qZCWf29RJaeAqsBQm1OZBxBUCtb4hkXar8XxDq71hx9hQbdoeTLRtVDRO5eqWCpY8OV3rzy9YeqW8imdByNY-D-NM-ffjJe4m1Hapl8YXiSJCiBASG1UB1RuiVAoUO-Ele30XzFjL73pZoP4GVU3vdw&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2FAABCDEF3-97A0-4BF9-B3AA-6F9277AB62B0%3Fstore_ref%3DSB_A03915211EVT84C2BYWCP-A0291596354ECXCA7GJJK%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0DQF4BJH8%2CB0DQF5PSLF%2CB0DQDZJRVD%2CB0DQF3FY95%2CB0DQF1N9VY%26lp_query%3DMobile%26lp_slot%3Ddesktop-inline%26sdp_ad_group%3D300222385127834%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
              - generic [ref=f4e661]:
                - generic [ref=f4e663]:
                  - link "Ringke" [ref=f4e665] [cursor=pointer]:
                    - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdUMtu00AUVVsBJbyqLIoUdkFkUTHJeOw8XGShGT8Sp8F5B5rNyLEntoVrux63SbvIll9gzSeAxBqJNSs2fANrPgAlKUhwdBfnPs595Zz9L99-_bidf4CRMGoPxmNLOmlOijvC0eGcRcGSXmmtM2--8G0riKd9wzk-rI88PlsmKrhmrTloeEj1_L43uIekWnltQhlOd4dkto_1UUsfmMP849wdl_G3WZzk74-tga52m5Y51bXCx53c05sM5cxOHZ8mLHXi0M4YDaIwiBidZfP8XfvMvo6jchAVnvAZcEKb88ABWwnYFoJEKN5iETWtoyqfgcxnZ8wFThyGzMmCOAKXCNzMAo6duhwkdhBlLAVOHGUsytAzMsCWRtVup6OrI7NrDalpdUxLpx1zolNNH56Mur1iLbcDD95___Du51et8PBPy-0SxUcIQgGKEDVQTahJAtozrcHxntpTj7r5FxrBamKYoI5X5HwLD69I_9KUuvg_rIi3Iv0VwRviFQ5UT18225cODrSri6WkoM-7uU-7fpYl_LhSWSwW5b9fqvAsThmvJLbHKhgTVdMNEch1DIFEDBkQEWNQM2RUr2NSQwS-3AhoyubKkFAMRVmoIkHQJ6OGpCJy-lrtAQyRLFTlmliVdPWNiuvNdvuklLg0dWkS-m6qZCWf29RJaeAqsBQm1OZBxBUCtb4hkXar8XxDq71hx9hQbdoeTLRtVDRO5eqWCpY8OV3rzy9YeqW8imdByNY-D-NM-ffjJe4m1Hapl8YXiSJCiBASG1UB1RuiVAoUO-Ele30XzFjL73pZoP4GVU3vdw&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2FAABCDEF3-97A0-4BF9-B3AA-6F9277AB62B0%3Fstore_ref%3DSB_A03915211EVT84C2BYWCP-A0291596354ECXCA7GJJK%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0DQF4BJH8%2CB0DQF5PSLF%2CB0DQDZJRVD%2CB0DQF3FY95%2CB0DQF1N9VY%26lp_query%3DMobile%26lp_slot%3Ddesktop-inline%26sdp_ad_group%3D300222385127834%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_logo&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                    - img "Ringke" [ref=f4e667]
                  - generic [ref=f4e669]:
                    - link "Ringke mobile cases & covers" [ref=f4e670] [cursor=pointer]:
                      - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdUMtu00AUVVsBJbyqLIoUdkFkUTHJeOw8XGShGT8Sp8F5B5rNyLEntoVrux63SbvIll9gzSeAxBqJNSs2fANrPgAlKUhwdBfnPs595Zz9L99-_bidf4CRMGoPxmNLOmlOijvC0eGcRcGSXmmtM2--8G0riKd9wzk-rI88PlsmKrhmrTloeEj1_L43uIekWnltQhlOd4dkto_1UUsfmMP849wdl_G3WZzk74-tga52m5Y51bXCx53c05sM5cxOHZ8mLHXi0M4YDaIwiBidZfP8XfvMvo6jchAVnvAZcEKb88ABWwnYFoJEKN5iETWtoyqfgcxnZ8wFThyGzMmCOAKXCNzMAo6duhwkdhBlLAVOHGUsytAzMsCWRtVup6OrI7NrDalpdUxLpx1zolNNH56Mur1iLbcDD95___Du51et8PBPy-0SxUcIQgGKEDVQTahJAtozrcHxntpTj7r5FxrBamKYoI5X5HwLD69I_9KUuvg_rIi3Iv0VwRviFQ5UT18225cODrSri6WkoM-7uU-7fpYl_LhSWSwW5b9fqvAsThmvJLbHKhgTVdMNEch1DIFEDBkQEWNQM2RUr2NSQwS-3AhoyubKkFAMRVmoIkHQJ6OGpCJy-lrtAQyRLFTlmliVdPWNiuvNdvuklLg0dWkS-m6qZCWf29RJaeAqsBQm1OZBxBUCtb4hkXar8XxDq71hx9hQbdoeTLRtVDRO5eqWCpY8OV3rzy9YeqW8imdByNY-D-NM-ffjJe4m1Hapl8YXiSJCiBASG1UB1RuiVAoUO-Ele30XzFjL73pZoP4GVU3vdw&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2FAABCDEF3-97A0-4BF9-B3AA-6F9277AB62B0%3Fstore_ref%3DSB_A03915211EVT84C2BYWCP-A0291596354ECXCA7GJJK%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0DQF4BJH8%2CB0DQF5PSLF%2CB0DQDZJRVD%2CB0DQF3FY95%2CB0DQF1N9VY%26lp_query%3DMobile%26lp_slot%3Ddesktop-inline%26sdp_ad_group%3D300222385127834%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_hl&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                    - generic [ref=f4e673]:
                      - button "Leave feedback on Sponsored ad" [ref=f4e677] [cursor=pointer]: Sponsored
                      - generic [ref=f4e679]: "|"
                      - generic [ref=f4e680]: Top 10 best-selling brand in this category
                      - generic [ref=f4e681]: "|"
                      - link "Shop Ringke" [ref=f4e683] [cursor=pointer]:
                        - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdUMtu00AUVVsBJbyqLIoUdkFkUTHJeOw8XGShGT8Sp8F5B5rNyLEntoVrux63SbvIll9gzSeAxBqJNSs2fANrPgAlKUhwdBfnPs595Zz9L99-_bidf4CRMGoPxmNLOmlOijvC0eGcRcGSXmmtM2--8G0riKd9wzk-rI88PlsmKrhmrTloeEj1_L43uIekWnltQhlOd4dkto_1UUsfmMP849wdl_G3WZzk74-tga52m5Y51bXCx53c05sM5cxOHZ8mLHXi0M4YDaIwiBidZfP8XfvMvo6jchAVnvAZcEKb88ABWwnYFoJEKN5iETWtoyqfgcxnZ8wFThyGzMmCOAKXCNzMAo6duhwkdhBlLAVOHGUsytAzMsCWRtVup6OrI7NrDalpdUxLpx1zolNNH56Mur1iLbcDD95___Du51et8PBPy-0SxUcIQgGKEDVQTahJAtozrcHxntpTj7r5FxrBamKYoI5X5HwLD69I_9KUuvg_rIi3Iv0VwRviFQ5UT18225cODrSri6WkoM-7uU-7fpYl_LhSWSwW5b9fqvAsThmvJLbHKhgTVdMNEch1DIFEDBkQEWNQM2RUr2NSQwS-3AhoyubKkFAMRVmoIkHQJ6OGpCJy-lrtAQyRLFTlmliVdPWNiuvNdvuklLg0dWkS-m6qZCWf29RJaeAqsBQm1OZBxBUCtb4hkXar8XxDq71hx9hQbdoeTLRtVDRO5eqWCpY8OV3rzy9YeqW8imdByNY-D-NM-ffjJe4m1Hapl8YXiSJCiBASG1UB1RuiVAoUO-Ele30XzFjL73pZoP4GVU3vdw&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fstores%2Fpage%2FAABCDEF3-97A0-4BF9-B3AA-6F9277AB62B0%3Fstore_ref%3DSB_A03915211EVT84C2BYWCP-A0291596354ECXCA7GJJK%26pd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26lp_asins%3DB0DQF4BJH8%2CB0DQF5PSLF%2CB0DQDZJRVD%2CB0DQF3FY95%2CB0DQF1N9VY%26lp_query%3DMobile%26lp_slot%3Ddesktop-inline%26sdp_ad_group%3D300222385127834%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_cta&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                        - generic [ref=f4e686]:
                          - text: Shop
                          - generic [ref=f4e687]: Ringke
                - group [ref=f4e691]:
                  - group [ref=f4e695]:
                    - list [ref=f4e696]:
                      - listitem [ref=f4e697]:
                        - generic [ref=f4e699]:
                          - link [aria-hidden] [ref=f4e700] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                          - link [ref=f4e702] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_img&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - img "Ringke Fusion-X Samsung Galaxy S25 Ultra Case Cover, Camo Black | Military Camo, Hard Back, Soft Flexible TPU Bumper, Scratch Resistant, Shockproof Protection" [ref=f4e705]
                          - generic [ref=f4e706]:
                            - link [aria-hidden] [ref=f4e707] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Ringke Fusion-X Samsung Galaxy S25 Ultra Case Cover, Camo Black | Military Camo, Hard Back, Soft Flexible TPU Bumper, Scratch Resistant, Shockproof Protection" [ref=f4e709] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_title&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Rated 4.4 out of 5 stars by 4757 reviews. Go to review section." [ref=f4e712] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_rating&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab#customerReviews
                              - generic [ref=f4e713]:
                                - generic [ref=f4e714]: "4.4"
                                - generic [ref=f4e715]: 4.4 out of 5 stars.
                                - generic [ref=f4e717]: 4,757
                            - link "Limited time deal" [ref=f4e719] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_badge&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "-37% ₹1,709.05" [ref=f4e724] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaSJH-u1kyAL-ZXE2cjevLZIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-rPTJkaT6aLhaecj64bFSk1klIU7aF1_ZwFYWbGHksW076uHeizaMy2OYWuKHDEHQi2YriSTR9ICtq-_dIbXF5Z2YGh4YzHzpTd1Z7Wr1PaPmaZ3nt4cKbOpY_8NylY9c_VarPbxVYUlTgGOa0wFmCOIUsTVhKYcDD2hFaoZssbbO0_qwMAE5QWTIM9hawXwS51LhLU-h6rbMyADymK0oAzpKEYs6yFKxlcJsFMCpICXLEUk4LgLOU05TLL8yp4dnQ8sdjx5q7vjeDrjd2PQeO3UsH2s7sfO5fNNRqRTz-8O3j2x9f7Prjvyf3TzSeyKIoiaei3JFVSVUk-cD1pr0D68Jq-bWXtmlYed8FmrEzr_aIjJ05WbuKb_yHnRntzMnONP6QqH5sRc52MFpjg9nXb7aKLr-vVN9VYs7zsicIm82m_a8lIcoFtBGIYIr2pK-Yo2HnVU5gQWCexKTQeTMuEcQFZEQXm1eM6JLW1URNPtPUZlnoEpBANyQKVbEKxPBUBookBaCLAgxISLoaISJGhDSZjvKyiQoa6iKnw9iPOLN-AX6-vvU&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF4BJH8%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-1-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_0_price&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                              - generic [ref=f4e725]:
                                - generic [ref=f4e726]: "-37%"
                                - generic [ref=f4e727]:
                                  - generic [ref=f4e728]: ₹1,709.05
                                  - generic [aria-hidden] [ref=f4e729]:
                                    - text: ₹
                                    - generic [ref=f4e730]:
                                      - text: 1,709
                                      - generic [ref=f4e731]: .
                                    - text: "05"
                            - generic [ref=f4e732]: "M.R.P: ₹2,699.00"
                      - listitem [ref=f4e735]:
                        - generic [ref=f4e737]:
                          - link [aria-hidden] [ref=f4e738] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                          - link [ref=f4e740] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_img&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - img "Ringke Rugged Gear Magnetic Compatible with Samsung Galaxy S25 Ultra Case Cover [Strong Magnet] Flexible Durable Anti-Slip TPU Shockproof Bumper Full Protection S25 Ultra Back Cover - Black" [ref=f4e743]
                          - generic [ref=f4e744]:
                            - link [aria-hidden] [ref=f4e745] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Ringke Rugged Gear Magnetic Compatible with Samsung Galaxy S25 Ultra Case Cover [Strong Magnet] Flexible Durable Anti-Slip TPU Shockproof Bumper Full Protection S25 Ultra Back Cover - Black" [ref=f4e747] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_title&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Rated 4.2 out of 5 stars by 98 reviews. Go to review section." [ref=f4e750] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_rating&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab#customerReviews
                              - generic [ref=f4e751]:
                                - generic [ref=f4e752]: "4.2"
                                - generic [ref=f4e753]: 4.2 out of 5 stars.
                                - generic [ref=f4e755]: "98"
                            - link "Limited time deal" [ref=f4e757] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_badge&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "-45% ₹1,994.05" [ref=f4e762] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJ7FnH3gRZyK8k3o3sPLdIMxrPjO0Rie21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqlMnh568_v9-rPDKgPDufzOeectG_rJXkxknIEr5F1_ZgFYWbGHs8XYx7pHuizaIi2GYWuGGDEJxF0IricTR5ABW1-XvkprS4MzWDQ8OZDZyJO608Ld-nrHgt0qzycO5NHMvve-7CsaufSuXntwoqGM5JjDKWk3SJBUM8WfKEoUCElSO8wjdp0uRJ9VkRALLERcEJ2FvAfhFkcu0uS5DrNdpFAETMVowCki6XjAieJmANwW0WIDinBcgwTwTLAUkTwRIBX5gTw7OR5Q-HjjVzfW-KXG_oeg4aupcOsp3pxcwf1dRySTr-8O3j2x9f7Orjvyf3T9SeQEmSpVMJnkFVVhUZHrjepHtgjayGX3lpm4aV9VygGTvzao_I2Jnjtav4xn_YmdHOHO9M4w-JqsdW5Gz752ticPv6zVbR4ftS-V0pFiIruq3WZrNp_mupFWUtvGnRlinZ4157NB32XmUU5RRly5jmuqjHBUYkR5zqUv2KU13WOpqkwbam1otclwEEnZAqTCUqkMJTCBRZDkAHBwTQkHY0SiWCKa1zHWdFHecs1CXBBrEfCW79ApD2vyA&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF5PSLF%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-2-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_1_price&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                              - generic [ref=f4e763]:
                                - generic [ref=f4e764]: "-45%"
                                - generic [ref=f4e765]:
                                  - generic [ref=f4e766]: ₹1,994.05
                                  - generic [aria-hidden] [ref=f4e767]:
                                    - text: ₹
                                    - generic [ref=f4e768]:
                                      - text: 1,994
                                      - generic [ref=f4e769]: .
                                    - text: "05"
                            - generic [ref=f4e770]: "M.R.P: ₹3,599.00"
                      - listitem [ref=f4e773]:
                        - generic [ref=f4e775]:
                          - link [aria-hidden] [ref=f4e776] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                          - link [ref=f4e778] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_img&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - img "Ringke Fusion Bold Magnetic Compatible with Samsung Galaxy S25 Ultra Case Cover [Strong Magnet] Firm Grip Frame Style Anti-Yellowing Hard Back Shockproof Soft TPU Bumer S25 Ultra Back Cover - Black" [ref=f4e781]
                          - generic [ref=f4e782]:
                            - link [aria-hidden] [ref=f4e783] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Ringke Fusion Bold Magnetic Compatible with Samsung Galaxy S25 Ultra Case Cover [Strong Magnet] Firm Grip Frame Style Anti-Yellowing Hard Back Shockproof Soft TPU Bumer S25 Ultra Back Cover - Black" [ref=f4e785] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_title&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Rated 3.9 out of 5 stars by 216 reviews. Go to review section." [ref=f4e788] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_rating&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab#customerReviews
                              - generic [ref=f4e789]:
                                - generic [ref=f4e790]: "3.9"
                                - generic [ref=f4e791]: 3.9 out of 5 stars.
                                - generic [ref=f4e793]: "216"
                            - link "₹2,053.90" [ref=f4e795] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBu-G1SrFIoQsiRaRJbMdrb4Is5Ncmzkb2xnkUaUbjmbE9wrG99pBkt0jLByAhaj6BL0CipqLhG6j5AARZKDi6xZHOPfdcnSo-_Pz15_d7tUe6JM5G_nzuyheDRaMitk5CmrItvLaGqyjcxMhl2XJyjvsn6iwqg21ughs6DMFZJJlRPIn8B5KstH-P2BaWd6ZGcKjbs6HtO9Pa0-p9QsvXPMtrD-eub5vewHWWtlX_VKk-v1VgSVGBY5jTAmcJ4hSyNGEphQEPa0dohW6ytM3S-rMyADhBZckw2FvAfhHkYuMuTaHjtk7LAPCYrigBOEsSijnLUrCWwG0WwKggJcgRSzktAM5STlMuvTB83bWg6Y3HtjlzPHcKHXfsuDYcOwsbWvb0YuZdNpRqRTj-8O3j2x9frPrjvyf3TzSeSIIgCl1BOpMUUZFF6cBx_f6BeWm2vNpLy9DN_NwBqr4zrvaI9J0xWTuyp_-HnRHtjMnO0P-QqH5sRvZ2MFpjnVnXb7ayJr2vVN9VYs7zst_pbDab9r-WOlHeQZsO6RiCNbGWI39hvcoJLAjMk5gUGm_GJYK4gIxoQvOKEU1Ue6qgSqeq0iwLTQRd0AuJTBWsACHsSkAWxQD0UIABCUlPJUTAiJAm01BeNlFBQ03gdBh7EWfmL6Div0U&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQDZJRVD%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-3-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_2_price&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                              - generic [ref=f4e797]:
                                - generic [ref=f4e798]: ₹2,053.90
                                - generic [aria-hidden] [ref=f4e799]:
                                  - text: ₹
                                  - generic [ref=f4e800]:
                                    - text: 2,053
                                    - generic [ref=f4e801]: .
                                  - text: "90"
                            - generic [ref=f4e802]: "M.R.P: ₹3,699.00"
                      - listitem [ref=f4e805]:
                        - generic [ref=f4e807]:
                          - link [aria-hidden] [ref=f4e808] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                          - link [ref=f4e810] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_img&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - img "Ringke Onyx Compatible with Samsung Galaxy S25 Ultra Case Cover Rugged Flexible Durable Anti-Slip TPU Protection Shockproof S25 Ultra Back Cover - Camo Black" [ref=f4e813]
                          - generic [ref=f4e814]:
                            - link [aria-hidden] [ref=f4e815] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Ringke Onyx Compatible with Samsung Galaxy S25 Ultra Case Cover Rugged Flexible Durable Anti-Slip TPU Protection Shockproof S25 Ultra Back Cover - Camo Black" [ref=f4e817] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_title&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Rated 4.2 out of 5 stars by 6145 reviews. Go to review section." [ref=f4e820] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_rating&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab#customerReviews
                              - generic [ref=f4e821]:
                                - generic [ref=f4e822]: "4.2"
                                - generic [ref=f4e823]: 4.2 out of 5 stars.
                                - generic [ref=f4e825]: 6,145
                            - link "₹1,662.50" [ref=f4e827] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWniRxx7E2Qhv5J4N7I3r5VIMxrPjO0Rju21hyS7RVo-AAlR8wl8ARI1FQ3fQM0HIMhCwdEtjnTuuefqVPHh568_v9-pPTRkaX46XSw85Wx40ahIreOQpmwLr-zRKgo3MfJYtpwMcP9Ym0dlsM0tcE1HITiJZCuKJ9H0vqyo7d8jtcXlrZkZHBrOfORM3VntSfUuoeVrnuW1Bwtv6lj-0HOXjl3_VKk-u1FgSVGBY5jTAmcJ4hSyNGEphQEPa_fQCl1naZul9adlAHCCypJhsLeA_SLIpcZtmkLXa3XLAPCYrigBOEsSijnLUrCWwU0WwKggJcgRSzktAM5STlMuPzenhmdDyx-PHWvu-t4Mut7Y9Rw4di8caDuzs7l_3lCrFfHow7ePb398seuP_p7cP9F4LIuiJHZE-URWJVWR5APXm_YPrHOr5dde2KZh5QMXaMbOvNwjMnbmZO0qvvEfdma0Myc70_hDovqRFTnb4ekaG8y-erNVdPl9pfquEnOel31B2Gw27X8tCVEuoI1ABFO0J4PO4FWv-zInsCAwT2JS6LwZlwjiAjKii81LRnRJ62miJnc1tVkWugQU0AuJQlWsAjHsyECRpAD0UIABCUlPI0TEiJAm01FeNlFBQ13kdBT7EWfWL3-Jvvg&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF3FY95%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-4-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_3_price&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                              - generic [ref=f4e829]:
                                - generic [ref=f4e830]: ₹1,662.50
                                - generic [aria-hidden] [ref=f4e831]:
                                  - text: ₹
                                  - generic [ref=f4e832]:
                                    - text: 1,662
                                    - generic [ref=f4e833]: .
                                  - text: "50"
                            - generic [ref=f4e834]: "M.R.P: ₹2,399.00"
                      - listitem [ref=f4e837]:
                        - generic [ref=f4e839]:
                          - link [aria-hidden] [ref=f4e840] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                          - link [ref=f4e842] [cursor=pointer]:
                            - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_img&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - img "Ringke Rugged Gear Compatible with Samsung Galaxy S25 Ultra Case Cover Flexible Durable Anti-Slip TPU Protection Shockproof Bumper Full Protection S25 Ultra Back Cover - Camo Black" [ref=f4e845]
                          - generic [ref=f4e846]:
                            - link [aria-hidden] [ref=f4e847] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_bkgd&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Ringke Rugged Gear Compatible with Samsung Galaxy S25 Ultra Case Cover Flexible Durable Anti-Slip TPU Protection Shockproof Bumper Full Protection S25 Ultra Back Cover - Camo Black" [ref=f4e849] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_title&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "Rated 4.1 out of 5 stars by 89 reviews. Go to review section." [ref=f4e852] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_rating&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab#customerReviews
                              - generic [ref=f4e853]:
                                - generic [ref=f4e854]: "4.1"
                                - generic [ref=f4e855]: 4.1 out of 5 stars.
                                - generic [ref=f4e857]: "89"
                            - link "Limited time deal" [ref=f4e859] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_badge&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                            - link "-33% ₹1,804.05" [ref=f4e864] [cursor=pointer]:
                              - /url: https://sponsored-ads.amazon.in/clk/?_encoding=UTF8&p=eAFdULuO00AUVVgBS3itUixS6IJIEWnixzr2JshCfiXxbmRvnIdEmtF4ZmyPSGyvPSTZLdLyAUiImk_gC5CoqWj4Bmo-AEEWCo5ucaRzzz1Xp4oPP3_9-f1O7aEhS9OzYDbzlPPBvFGRWscRTdkWXtnDVRxtEuSxbDHu496xNo3LcJtb4JoOI3Aay1acjOPgvqyo7d8jtcXFrYkZHhrOdOgE7qT2pHqX0PI1z_Lag5kXOJY_8NyFY9c_VarPbhRYUlTgBOa0wNkScQpZumQphSGPavfQCl1naZul9adlCPASlSXDYG8B-0WQS43bNIWu1-qUIeAJXVECcLZcUsxZloK1DG6yAEYFKUGOWMppAXCWcppy-bkZGJ4NLX80cqyp63sT6Hoj13PgyJ070HYm51P_oqFWK-LRh28f3_74Ytcf_T25f6LxWBZFSTwR5VNZlVRFkg9cL-gdWBdWy6-9sE3Dyvsu0IydeblHbOzM8dpVfOM_7Mx4Z453pvGHxPUjK3a2g7M1Nph99War6PL7SvVdJeE8L3uCsNls2v9aEuJcQBuBCKZoj_uS152_epkTWBCYLxNS6LyZlAjiAjKii81LRnRJ62qiJnc0tVkWugQ6oBsRhapYBWJ0IgNFkkLQRSEGJCJdjRARI0KaTEd52UQFjXSR02Hix5xZvwCQJr8g&v=c1&r=https%3A%2F%2Fwww.amazon.in%2Fgp%2Faw%2Fd%2FB0DQF1N9VY%3Fpd_rd_plhdr%3Dt%26hsa_cr_id%3D0%26qid%3D1797072576%26sr%3D1-5-9fd4e6c6-0f32-411b-9abc-dfd97dd0cadd%26i%3Daps%26aref%3D0teHhOgtiC&ref_=sbx__sbtcd2_asin_4_price&pd_rd_w=vVPti&content-id=amzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d%3Aamzn1.sym.1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_p=1183c3aa-8812-4b69-b5a0-47d783e4595d&pf_rd_r=1WJ80CXHXD87SQX0EW0S&pd_rd_wg=ioyje&pd_rd_r=683d1be8-3b87-42c8-82e1-85ba16b051ab
                              - generic [ref=f4e865]:
                                - generic [ref=f4e866]: "-33%"
                                - generic [ref=f4e867]:
                                  - generic [ref=f4e868]: ₹1,804.05
                                  - generic [aria-hidden] [ref=f4e869]:
                                    - text: ₹
                                    - generic [ref=f4e870]:
                                      - text: 1,804
                                      - generic [ref=f4e871]: .
                                    - text: "05"
                            - generic [ref=f4e872]: "M.R.P: ₹2,699.00"
          - link "Go back to filtering menu" [ref=f4e878] [cursor=pointer]:
            - /url: "#s-skipLinkTargetForFilterOptions"
        - dialog "Filters" [ref=f4e879]:
          - link "Skip to main search results" [ref=f4e881] [cursor=pointer]:
            - /url: "#s-skipLinkTargetForMainSearchResults"
    - complementary "Your recently viewed items and featured recommendations" [ref=f4e882]:
      - generic [ref=f4e890]:
        - heading "See personalized recommendations" [level=2] [ref=f4e891]
        - link "Sign in" [ref=f4e894] [cursor=pointer]:
          - /url: https://www.amazon.in/ap/signin?openid.mode=checkid_setup&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0&openid.return_to=https%3A%2F%2Fwww.amazon.in%2Fref%3Drhf_sign_in&openid.assoc_handle=inflex&openid.pape.max_auth_age=0
        - generic [ref=f4e895]:
          - text: New customer?
          - link "Start here." [ref=f4e896] [cursor=pointer]:
            - /url: https://www.amazon.in/ap/register?openid.mode=checkid_setup&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0&openid.return_to=https%3A%2F%2Fwww.amazon.in%2Fref%3Drhf_sign_in&openid.assoc_handle=inflex
    - generic [ref=f4e897]:
      - button "Back to top" [ref=f4e898] [cursor=pointer]
      - generic [ref=f4e900]:
        - generic [ref=f4e901]:
          - heading "Get to Know Us" [level=6] [ref=f4e902]
          - list [ref=f4e903]:
            - listitem [ref=f4e904]:
              - link "About Amazon" [ref=f4e905] [cursor=pointer]:
                - /url: https://www.aboutamazon.in/?utm_source=gateway&utm_medium=footer
            - listitem [ref=f4e906]:
              - link "Careers" [ref=f4e907] [cursor=pointer]:
                - /url: https://amazon.jobs
            - listitem [ref=f4e908]:
              - link "Press Releases" [ref=f4e909] [cursor=pointer]:
                - /url: https://press.aboutamazon.in/?utm_source=gateway&utm_medium=footer
            - listitem [ref=f4e910]:
              - link "Amazon Science" [ref=f4e911] [cursor=pointer]:
                - /url: https://www.amazon.science
        - generic [ref=f4e913]:
          - heading "Connect with Us" [level=6] [ref=f4e914]
          - list [ref=f4e915]:
            - listitem [ref=f4e916]:
              - link "Facebook" [ref=f4e917] [cursor=pointer]:
                - /url: https://www.facebook.com/AmazonIN
            - listitem [ref=f4e918]:
              - link "Twitter" [ref=f4e919] [cursor=pointer]:
                - /url: https://x.com/AmazonIN
            - listitem [ref=f4e920]:
              - link "Instagram" [ref=f4e921] [cursor=pointer]:
                - /url: https://www.instagram.com/amazondotin
        - generic [ref=f4e923]:
          - heading "Make Money with Us" [level=6] [ref=f4e924]
          - list [ref=f4e925]:
            - listitem [ref=f4e926]:
              - link "Sell on Amazon" [ref=f4e927] [cursor=pointer]:
                - /url: /b/?node=2838698031&ld=AZINSOANavDesktopFooter_C&ref_=nav_footer_sell_C
            - listitem [ref=f4e928]:
              - link "Sell under Amazon Accelerator" [ref=f4e929] [cursor=pointer]:
                - /url: https://accelerator.amazon.in/?ref_=map_1_b2b_GW_FT
            - listitem [ref=f4e930]:
              - link "Protect and Build Your Brand" [ref=f4e931] [cursor=pointer]:
                - /url: https://brandservices.amazon.in/?ref=AOINABRLGNRFOOT&ld=AOINABRLGNRFOOT
            - listitem [ref=f4e932]:
              - link "Amazon Global Selling" [ref=f4e933] [cursor=pointer]:
                - /url: https://sell.amazon.in/grow-your-business/amazon-global-selling.html?ld=AZIN_Footer_V1&ref=AZIN_Footer_V1
            - listitem [ref=f4e934]:
              - link "Supply to Amazon" [ref=f4e935] [cursor=pointer]:
                - /url: https://supply.amazon.com/?ref_=footer_sta&lang=en-IN
            - listitem [ref=f4e936]:
              - link "Become an Affiliate" [ref=f4e937] [cursor=pointer]:
                - /url: https://affiliate-program.amazon.in/?utm_campaign=assocshowcase&utm_medium=footer&utm_source=GW&ref_=footer_assoc
            - listitem [ref=f4e938]:
              - link "Fulfilment by Amazon" [ref=f4e939] [cursor=pointer]:
                - /url: https://services.amazon.in/services/fulfilment-by-amazon/benefits.html/ref=az_footer_fba?ld=AWRGINFBAfooter
            - listitem [ref=f4e940]:
              - link "Advertise Your Products" [ref=f4e941] [cursor=pointer]:
                - /url: https://advertising.amazon.in/?ref=Amz.in
            - listitem [ref=f4e942]:
              - link "Amazon Pay on Merchants" [ref=f4e943] [cursor=pointer]:
                - /url: https://www.amazonpay.in/merchant?ref_=footer_mm_apay
        - generic [ref=f4e945]:
          - heading "Let Us Help You" [level=6] [ref=f4e946]
          - list [ref=f4e947]:
            - listitem [ref=f4e948]:
              - link "Your Account" [ref=f4e949] [cursor=pointer]:
                - /url: /gp/css/homepage.html?ref_=footer_ya
            - listitem [ref=f4e950]:
              - link "Returns Centre" [ref=f4e951] [cursor=pointer]:
                - /url: /gp/css/returns/homepage.html?ref_=footer_hy_f_4
            - listitem [ref=f4e952]:
              - link "Recalls and Product Safety Alerts" [ref=f4e953] [cursor=pointer]:
                - /url: https://www.amazon.in/your-product-safety-alerts?ref_=footer_bsx_ypsa
            - listitem [ref=f4e954]:
              - link "100% Purchase Protection" [ref=f4e955] [cursor=pointer]:
                - /url: /gp/help/customer/display.html?nodeId=201083470&ref_=footer_swc
            - listitem [ref=f4e956]:
              - link "Amazon App Download" [ref=f4e957] [cursor=pointer]:
                - /url: /gp/browse.html?node=6967393031&ref_=footer_mobapp
            - listitem [ref=f4e958]:
              - link "Help" [ref=f4e959] [cursor=pointer]:
                - /url: /gp/help/customer/display.html?nodeId=200507590&ref_=footer_gw_m_b_he
      - generic [ref=f4e961]:
        - link "Amazon India Home" [ref=f4e964] [cursor=pointer]:
          - /url: /ref=footer_logo
        - generic [ref=f4e967]:
          - generic [ref=f4e968]:
            - link "Choose a language for shopping. Current selection is English." [ref=f4e969] [cursor=pointer]:
              - /url: /customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=footer_lang
              - generic [ref=f4e971]: English
            - button "Expand to Change Language or Country" [ref=f4e972] [cursor=pointer]
          - button "Choose a country/region for shopping. The current selection is India." [ref=f4e973] [cursor=pointer]:
            - generic [ref=f4e975]: India
      - generic "More on Amazon" [ref=f4e976]:
        - generic "More on Amazon" [ref=f4e977]:
          - list [ref=f4e978]:
            - listitem [ref=f4e979]:
              - link [ref=f4e980] [cursor=pointer]:
                - /url: https://www.abebooks.com/
                - heading "AbeBooks" [level=5] [ref=f4e981]
                - generic [ref=f4e982]: Books, art& collectibles
            - listitem [aria-hidden] [ref=f4e983]
            - listitem [ref=f4e984]:
              - link [ref=f4e985] [cursor=pointer]:
                - /url: https://aws.amazon.com/what-is-cloud-computing/?sc_channel=EL&sc_campaign=IN_amazonfooter
                - heading "Amazon Web Services" [level=5] [ref=f4e986]
                - generic [ref=f4e987]: Scalable CloudComputing Services
            - listitem [aria-hidden] [ref=f4e988]
            - listitem [ref=f4e989]:
              - link [ref=f4e990] [cursor=pointer]:
                - /url: https://www.audible.in/
                - heading "Audible" [level=5] [ref=f4e991]
                - generic [ref=f4e992]: DownloadAudio Books
            - listitem [aria-hidden] [ref=f4e993]
            - listitem [ref=f4e994]:
              - link [ref=f4e995] [cursor=pointer]:
                - /url: https://www.imdb.com/
                - heading "IMDb" [level=5] [ref=f4e996]
                - generic [ref=f4e997]: Movies, TV& Celebrities
          - list [ref=f4e998]:
            - listitem [ref=f4e999]:
              - link [ref=f4e1000] [cursor=pointer]:
                - /url: https://www.shopbop.com/
                - heading "Shopbop" [level=5] [ref=f4e1001]
                - generic [ref=f4e1002]: DesignerFashion Brands
            - listitem [aria-hidden] [ref=f4e1003]
            - listitem [ref=f4e1004]:
              - link [ref=f4e1005] [cursor=pointer]:
                - /url: /business?ref=footer_aingw
                - heading "Amazon Business" [level=5] [ref=f4e1006]
                - generic [ref=f4e1007]: Everything ForYour Business
            - listitem [aria-hidden] [ref=f4e1008]
            - listitem [ref=f4e1009]:
              - link "Amazon Music Stream millions of songs" [ref=f4e1010] [cursor=pointer]:
                - /url: /music/player?ref=footer_apm
                - heading "Amazon Music" [level=5] [ref=f4e1011]
                - generic [ref=f4e1012]: Stream millions of songs
            - listitem [aria-hidden] [ref=f4e1013]
            - listitem [aria-hidden] [ref=f4e1014]
      - generic [ref=f4e1015]:
        - list [ref=f4e1016]:
          - listitem [ref=f4e1017]:
            - link "Conditions of Use & Sale" [ref=f4e1018] [cursor=pointer]:
              - /url: /gp/help/customer/display.html?nodeId=200545940&ref_=footer_cou
          - listitem [ref=f4e1019]:
            - link "Privacy Notice" [ref=f4e1020] [cursor=pointer]:
              - /url: /gp/help/customer/display.html?nodeId=200534380&ref_=footer_privacy
          - listitem [ref=f4e1021]:
            - link "Interest-Based Ads" [ref=f4e1022] [cursor=pointer]:
              - /url: /gp/help/customer/display.html?nodeId=202075050&ref_=footer_iba
        - generic [ref=f4e1023]: © 1996-2026, Amazon.com, Inc. or its affiliates
    - iframe [ref=f4e1025]:
      - iframe [ref=f6e2]
  - status
```

# Test source

```ts
  100 |   await landingPage.givingInputWithinSearchBar(searchTerm);
  101 |   await landingPage.clickingOnSubmitSearchButton();
  102 |   
  103 |  
  104 | 
  105 |   await genericUtility.clearBlockers();
  106 |   log.info("Search submitted; checking that the Brands filter is in the left navigation");
  107 |   await genericUtility.requireFilter("brands");
  108 | 
  109 |   const filterOptions: Locator[] = (await productPage.listBrandsOptionsByNew.all());
  110 |   console.log(`The filteroptions count is ${filterOptions.length}`);
  111 |   log.info(`Brands list: ${filterOptions.length} option(s) found with the new layout locator; ${filterOptions.length === 0 ? "using the old layout locator" : "using the new layout locator"}`);
  112 |   let allResults: Map<string, string | number | boolean | string[] | null>[];
  113 | 
  114 |   if (filterOptions.length == 0) {
  115 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByOld, "brandsold");
  116 |   } else {
  117 |     allResults = await brandFilterFlows.applyFilterAndValidateBrandsFilterWithResult(productPage.listBrandsOptionsByNew, "brands");
  118 |   }
  119 | 
  120 |   log.info(`Checking the results: ${allResults.length} brand(s) validated, ${brandFilterFlows.notAppliedOptions.length} not applied`);
  121 |   // Filter applied + list has data: every brand option needs a result, and at least one must exist.
  122 |   expect.soft(brandFilterFlows.notAppliedOptions.length, `Every brand option was applied (not applied: ${brandFilterFlows.notAppliedOptions.join('; ') || 'none'})`).toBe(0);
  123 |   requireSome(allResults.length, 'At least one brand was validated (the brand list was not empty)');
  124 | 
  125 |   for (const result of allResults) {
  126 |     const isValid: boolean = result.get('isValid') as boolean;
  127 |     const brand: string = result.get("brand") as string;
  128 |     const mismatches: string[] = result.get("mismatches") as string[];
  129 | 
  130 |     if (!isValid) {
  131 |       console.error(`[${testName}] Brand validation failed for '${brand}'. ${mismatches.length} mismatches found.`);
  132 |       // One failure per brand; the message shows how many titles are wrong and the first one.
  133 |       expect.soft(mismatches.length, `Brand '${brand}': ${mismatches.length} title(s) without the brand. First: ${mismatches[0].slice(0, 400)}`).toBe(0);
  134 |     } else {
  135 |       console.log(`[${testName}] All product titles matched for brand: '${brand}'`);
  136 |     }
  137 |   }
  138 | });
  139 | 
  140 | 
  141 | 
  142 | if (appliesTo("Storage Capacity", searchTerm)) test(`${searchTerm}: verifyingStorageCapacityFilterFunctionality `, async ({ page }, testInfo) =>{
  143 | 		
  144 |   const landingPage = new AmazonLandingPage(page);
  145 |   const productPage = new ProductListingPage(page);
  146 |   const genericUtility = new GenericUtility(page,testInfo);
  147 | 	const sharedFilterFlows = new SharedFilterFlows(page,testInfo);
  148 |   const testName: string = testInfo.title;
  149 | 
  150 | 	
  151 | 		await landingPage.openingLandingPage();
  152 | 		await genericUtility.clearBlockers();
  153 | 		await landingPage.givingInputWithinSearchBar(searchTerm);
  154 | 		await landingPage.clickingOnSubmitSearchButton();
  155 | 		
  156 | 		
  157 | 		await genericUtility.clearBlockers();
  158 | 		const heading: string = headingFor("Storage Capacity", searchTerm);
  159 | 		await genericUtility.requireFilter(heading);
  160 | 
  161 | 
  162 | 		let results:Map<string,string | number |boolean |null |string[]>[] =await sharedFilterFlows.applyFilterAndValidateProductsWithResult(productPage.getFilterOptionsByHeading(heading), heading);
  163 | 
  164 | 		// 1. Filter applied: every option should have been clicked and shown as applied.
  165 | 		expect.soft(sharedFilterFlows.notAppliedOptions.length, `Every filter option was applied (not applied: ${sharedFilterFlows.notAppliedOptions.join(', ') || 'none'})`).toBe(0);
  166 | 		// 2. Data extracted: drop products whose page details were not read (not a filter defect).
  167 | 		results = genericUtility.onlyCapturedProducts(results, testName);
  168 | 		// 3. List has data: nothing validated means nothing was checked, so fail instead of passing.
  169 | 		requireSome(results.length, 'At least one product was validated (the filter returned products and a product page could be read)');
  170 | 
  171 | 		console.log(`[${testName}] Retrieved ${results.length} results from applyFilterAndValidateProductsWithResult.`);
  172 | 		
  173 | 
  174 | 		let compared:number = 0;
  175 | 		let skipped:number = 0;
  176 | 		let mismatched:number = 0;
  177 | 		for (const product of results) {
  178 | 			const filter:string = genericUtility.safeLower(product.get("filter"));
  179 | 			const title:string = genericUtility.safeLower(product.get("title"));
  180 | 			const keyFeatures:string = genericUtility.safeLower(product.get("keyFeatures"));
  181 | 			const about :string= genericUtility.safeLower(product.get("about"));
  182 | 			const techDetails:string = genericUtility.safeLower(product.get("techDetails"));
  183 | 			const match = rangeMatch(filter, ["memory storage capacity", "hard drive size", "hard disk size", "drivememory storage capacity"], { title, keyFeatures, about, techDetails });
  184 | 
  185 | 			// 4. Comparable: without a Storage Capacity row in the spec table nothing can be said, so the product is skipped.
  186 | 			if (match.status === "unknown") {
  187 | 				console.warn(`[${testName}] No usable Storage Capacity row for filter '${filter}' on product '${title}'; not counting it as a mismatch`);
  188 | 				skipped++;
  189 | 				continue;
  190 | 			}
  191 | 			compared++;
  192 | 
  193 | 			if (match.status === "mismatch") {
  194 | 				mismatched++;
  195 | 				console.error(`[${testName}] Mismatch found for filter '${filter}' on product '${title}' (row says: ${match.rowValue})`);
  196 | 				console.debug(`[${testName}] Key Features: ${keyFeatures}`);
  197 | 				console.debug(`[${testName}] About: ${about}`);
  198 | 				console.debug(`[${testName}] Tech Details: ${techDetails}`);
  199 | 
> 200 | 				expect.soft(match.status, `Filter '${filter}' does not fit the product (Storage Capacity row says: ${match.rowValue}): ${title.slice(0, 80)}`).toBe("match");
      |                                                                                                                                                    ^ Error: Filter 'up to 3.9 gb' does not fit the product (Storage Capacity row says: 2000 gb): iphone 18 pro max (2 tb) - burgundy
  201 | 			} else {
  202 | 				console.log(`[${testName}] Filter '${filter}' fits the Storage Capacity row (${match.rowValue}) on '${title.slice(0, 60)}'`);
  203 | 			}
  204 | 		}
  205 | 		console.log(`[${testName}] Summary: ${results.length} products read, ${compared} compared, ${skipped} skipped (nothing to compare), ${mismatched} did not fit the filter.`);
  206 | 		// 5. Something compared: if no product could be compared, nothing was checked, so fail instead of passing.
  207 | 		requireSome(compared, 'At least one product could be compared with the Storage Capacity filter');
  208 | 
  209 | 
  210 | 	});
  211 | 
  212 | 
  213 | 
  214 | // Battery: Amazon offers different battery filters per product type (phones: Battery Capacity and Battery Life, tablets: Battery Power
  215 | // and Battery Life, laptops and speakers: Battery Life, headphones: Battery Charge Time). So one test per search term looks at which of
  216 | // them the left navigation shows and checks each one it finds.
  217 | // `rows` are the spec-table rows read for that filter (Amazon calls the same thing "Battery Life" or "Battery Average Life").
  218 | const batteryFilters = [
  219 |   { heading: "Battery Life", key: "batterylife", rows: ["battery life", "battery average life"], options: (p: ProductListingPage): Locator => p.listBatteryLifeOptionsBy },
  220 |   { heading: "Battery Capacity", key: "batterycapacity", rows: ["battery capacity"], options: (p: ProductListingPage): Locator => p.listBatteryCapacityOptionsBy },
  221 |   { heading: "Battery Power", key: "batterypower", rows: ["battery power"], options: (p: ProductListingPage): Locator => p.listBatteryPowerOptionsBy },
  222 |   { heading: "Battery Charge Time", key: "batterychargetime", rows: ["battery charge time"], options: (p: ProductListingPage): Locator => p.listBatteryChargeTimeOptionsBy },
  223 | ];
  224 | 
  225 | if (appliesTo("Battery", searchTerm)) test(`${searchTerm}: verifyingBatteryFiltersFunctionality `, async ({ page }, testInfo) => {
  226 | 
  227 | 	const landingPage = new AmazonLandingPage(page);
  228 | 	const productPage = new ProductListingPage(page);
  229 | 	const genericUtility = new GenericUtility(page,testInfo);
  230 | 	const sharedFilterFlows = new SharedFilterFlows(page,testInfo);
  231 | 	const testName: string = testInfo.title;
  232 | 
  233 | 	await landingPage.openingLandingPage();
  234 | 	await genericUtility.clearBlockers();
  235 | 	await landingPage.givingInputWithinSearchBar(searchTerm);
  236 | 	await landingPage.clickingOnSubmitSearchButton();
  237 | 
  238 | 	// Which of the battery filters does this page show? The test is skipped if it shows none of them.
  239 | 	await genericUtility.clearBlockers();
  240 | 	const offered: string[] = await genericUtility.requireAnyFilter(batteryFilters.map((battery) => battery.heading));
  241 | 	console.log(`[${testName}] Battery filters shown for '${searchTerm}': ${offered.join(', ')}`);
  242 | 
  243 | 	for (const battery of batteryFilters.filter((b) => offered.some((name) => name.toLowerCase() === b.heading.toLowerCase()))) {
  244 | 		console.log(`[${testName}] ===== ${battery.heading} =====`);
  245 | 		sharedFilterFlows.notAppliedOptions = [];
  246 | 
  247 | 		let results:Map<string,string | number |boolean |null |string[]>[] =await sharedFilterFlows.applyFilterAndValidateProductsWithResult(battery.options(productPage),battery.key);
  248 | 
  249 | 		// 1. Filter applied: every option should have been clicked and shown as applied.
  250 | 		expect.soft(sharedFilterFlows.notAppliedOptions.length, `${battery.heading}: every filter option was applied (not applied: ${sharedFilterFlows.notAppliedOptions.join(', ') || 'none'})`).toBe(0);
  251 | 		// 2. Data extracted: drop products whose page details were not read (not a filter defect).
  252 | 		results = genericUtility.onlyCapturedProducts(results, testName);
  253 | 		// 3. List has data: nothing validated means nothing was checked, so this filter fails (the other filters still run).
  254 | 		expect.soft(results.length, `${battery.heading}: at least one product was validated (the filter returned products and a product page could be read)`).toBeGreaterThan(0);
  255 | 
  256 | 		console.log(`[${testName}] ${battery.heading}: retrieved ${results.length} results from applyFilterAndValidateProductsWithResult.`);
  257 | 
  258 | 		let compared:number = 0;
  259 | 		let skipped:number = 0;
  260 | 		let mismatched:number = 0;
  261 | 		for (const product of results) {
  262 | 			const filter:string = genericUtility.safeLower(product.get("filter"));
  263 | 			const title:string = genericUtility.safeLower(product.get("title"));
  264 | 			const keyFeatures:string = genericUtility.safeLower(product.get("keyFeatures"));
  265 | 			const about :string= genericUtility.safeLower(product.get("about"));
  266 | 			const techDetails:string = genericUtility.safeLower(product.get("techDetails"));
  267 | 			const match = rangeMatch(filter, battery.rows, { title, keyFeatures, about, techDetails });
  268 | 
  269 | 			// 4. Comparable: without a matching row in the spec table nothing can be said, so the product is skipped.
  270 | 			if (match.status === "unknown") {
  271 | 				console.warn(`[${testName}] No usable ${battery.heading} row for filter '${filter}' on product '${title}'; not counting it as a mismatch`);
  272 | 				skipped++;
  273 | 				continue;
  274 | 			}
  275 | 			compared++;
  276 | 
  277 | 			if (match.status === "mismatch") {
  278 | 				mismatched++;
  279 | 				console.error(`[${testName}] Mismatch found for ${battery.heading} filter '${filter}' on product '${title}' (row says: ${match.rowValue})`);
  280 | 				console.debug(`[${testName}] Key Features: ${keyFeatures}`);
  281 | 				console.debug(`[${testName}] About: ${about}`);
  282 | 				console.debug(`[${testName}] Tech Details: ${techDetails}`);
  283 | 
  284 | 				expect.soft(match.status, `${battery.heading}: filter '${filter}' does not fit the product (row says: ${match.rowValue}): ${title.slice(0, 80)}`).toBe("match");
  285 | 			} else {
  286 | 				console.log(`[${testName}] ${battery.heading} filter '${filter}' fits the row (${match.rowValue}) on '${title.slice(0, 60)}'`);
  287 | 			}
  288 | 		}
  289 | 		console.log(`[${testName}] ${battery.heading} summary: ${results.length} products read, ${compared} compared, ${skipped} skipped (nothing to compare), ${mismatched} did not fit the filter.`);
  290 | 		// 5. Something compared: if no product could be compared, nothing was checked for this filter.
  291 | 		expect.soft(compared, `${battery.heading}: at least one product could be compared with the filter`).toBeGreaterThan(0);
  292 | 	}
  293 | 
  294 | });
  295 | 
  296 | 
  297 | 
  298 | if (appliesTo("Discount", searchTerm)) test(`${searchTerm}: verifyingDiscountFilterFunctionality `,async ({page},testInfo)=> {
  299 | 		
  300 | 				
```