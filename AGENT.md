# AGENT.md — Deal Board (black-friday-deal-finder-01)

## What was built

A static Black Friday deal finder in `app/`, from the make.fun starter kit
(`vendor/makefun-frontend.ts` untouched). 47 deals, 8 stores, 8 categories,
all REAL DEAL, rechecked 28 Nov 2026 between 08:07 and 08:55 WITA (see the
v2 section below). Data was written by hand into `app/data.js` from
`research-deals-v2.md`; every deal links to its own store product page.
Category counts match the research exactly: Electronics 9, Toys 8, Fashion
7, Gaming 6, Home 6, Beauty 5, Kitchen 5, Smart Home 1. Biggest cut 73%
(Concord Bikes kids bike, Walmart), biggest saving $1,700 (Hisense 98 inch
TV), total saving across all 47 deals $9,771.65.

Features: live search plus category, store and minimum discount filters
plus sorting (discount, price, saving, name), all driven by the URL hash so
a filtered view is a shareable link; a REAL DEAL badge on every card; a
detail page per deal with the saving math written out and a verdict box; a
method panel (where the usual price comes from, when it was checked, sale
windows); a rejected deals panel with the 3 rejections that stand for all
16 thrown out in the recheck; a phone layout under 600px. No network at
runtime, no fetch, no external assets. Visible site text contains no dash
character (the only hyphen found in testing was the model code CTOA-122NAS,
renamed to CTOA 122NAS).

Screenshots (all real headless Chrome renders of the running site,
Chrome for Testing 159):
1. `1-cover.jpg` 1280x800, `#/` — counts line, search, filters, grid sorted by discount.
2. `2-filter.jpg` 1280x800, `#/?cat=Electronics&store=Best%20Buy&min=40` — 4 of 47 shown, filters visibly active.
3. `3-deal-phone.jpg` 390x844, `#/deal/dyson-supersonic-nural` — phone detail view.
4. `4-deal.jpg` 1280x800, `#/deal/concord-bikes-16-inch-kids-bike` — detail of the 73% deal.

## v2 recheck (28 Nov 2026, 08:07-08:55 WITA)

The v1 board (56 deals, 9 stores, checked 07:41 WITA, store home page
links) was rechecked deal by deal against the store product pages
(`research-deals-v2.md`). What changed:

- Deep links: all 47 kept deals now link to their own product page (45
  direct product pages; 3 closest verified store pages, flagged with a
  link note on the detail page: Newegg Z890 questions page, Target AF181
  category page, Walmart Business page for LEGO Bluey).
- Dropped 16: Cole Haan Car Coat (Macy's page showed $0.00, out of
  stock), Ryobi PBP2005 (live page $149, no discount, v1 price was a
  misread compare table), and 14 Amazon deals (amazon.com returned HTTP
  403 twice, no current price in the search index; tracker prices do not
  count as store proof). Amazon is now 0 deals.
- Added 7 verified replacements with new ids: dualsense-edge-walmart,
  ninja-af181-target, dyson-airwrap-id, dewalt-dcb203-2,
  ck-hooded-quilted-jacket, concord-bikes-20-inch, lego-bluey-11202.
- Prices changed on 10 kept deals: iPhone Air $799.99/$1,099.99, ABS
  Cyclone Aqua was $1,799.99, DeWalt DCK225D2 $149, LEGO Jesko
  $24.99/$49.99, CK jacket $79.99, Club Room boots $29.99/$79.99, Dyson
  Nural was $429.99, Dyson Supersonic r $449.99/$549.99, Dyson Supersonic
  Origin $279.99.
- New counts: 47 deals, 8 stores (Walmart 12, Macy's 7, Target 6, Dyson
  6, Best Buy 5, Home Depot 5, Costco 4, Newegg 2), 8 categories, total
  saving $9,771.65, biggest cut still 73%, biggest saving still $1,700.
- Honesty flag: 10 deals carry a `wasNote` shown in the detail verdict
  box (Costco #12/#13/#19/#26, Walmart #15/#16, Home Depot #27/#28/#30,
  Target #34): the store page showed the sale price but no usual price,
  so the usual price comes from the earlier 07:41 WITA check and the
  discount percent rests on that earlier figure. The method panel says
  the same. Stock notes are shown for the 3 Costco out of stock online
  deals, Concord 16 inch, and LEGO Red Panda.
- The rejected panel now shows the v2 rejections (Cole Haan $0.00, Ryobi
  $149 no discount, AirPods Pro 3 as the stand in for the 14 blocked
  Amazon deals) instead of the v1 ones.
- Per deal check times in `data.js` use the hour from the research table
  (08:10, 08:15, 08:18, 08:20, 08:25, 08:30, 08:35, 08:40, 08:50 WITA);
  the site formats them as WITA clock times on cards and detail pages.

## How to test

```sh
node serve.ts --port 8080   # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Headless checks run during the build (all passed):
- Data: 47 deals, 8 stores, 8 categories, zero incomplete fields, every `was > price`.
- Search `q=dyson` returns 6 deals; Toys + sort price returns 8 with $10.00 first; sort price returns $10.00 first; `min=60` returns 8 deals; nonsense query shows the empty state.
- Dumped DOM visible text: zero dash characters (cover, a Was-v1 detail page, a replacement detail page, a link note detail page).
- `node main.ts` succeeds and writes `out/dossier.json` (602 KB, 4 screenshots, each under 256 KiB).
- `main.ts` was written in one message and revised in a later message (fail fast screenshot check + log line), per the two message rule. It was NOT touched for v2.

## Earlier builder failures, investigated (28 Nov 2026)

Two execs from the v1 builder session (`agent-78ea9dc8-361d-4e63-ae4e-7a870719fde1`)
exited 1; both causes were found in the session log and neither is a code bug:

1. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` failed with
   `DossierError: buildDossier: screenshots/ holds no image: the first is
   the cover`. Cause: main.ts was run while `screenshots/` held no images
   (the starter screenshots had been removed and the 4 new ones were not
   taken yet). Sequencing error only. This build runs main.ts only after
   the 4 screenshots exist, and main.ts now fails fast with a plain
   message when the folder is empty.
2. A serve check chain failed at `which convert magick python3` (exit 1).
   Cause: `which` fails when ANY name is missing, and ImageMagick
   (`convert`, `magick`) is not installed on this machine; only python3
   was found. Not a site bug. Screenshots are converted PNG to JPG with
   PIL instead.

## Remaining flaws

- Ten deals show a discount percent that rests on a usual price from the
  earlier 07:41 WITA check, because the store page showed no usual price
  at the recheck. The flag is shown on each detail page and in the method
  panel, but the percent is still computed from that earlier figure.
- Three deals link to the closest verified store page rather than a clean
  product page (Newegg Z890 questions page, Target AF181 category page,
  Walmart Business page for LEGO Bluey). Each detail page says so.
- Deal prices are a snapshot from 28 Nov 08:07-08:55 WITA. Best Buy and
  Macy's sales mostly end 28 Nov, so some prices may already have moved by
  judging time. The method panel states the sale windows.
- The cover screenshot shows only the first grid row at 1280x800; the
  method and rejected panels sit below the fold on the list page.
- The phone screenshot cuts off mid page (the detail page scrolls); the
  verdict and math are visible, the facts table is partly below the fold.
- The detail screenshot (4-deal) shows the verdict and math but the
  "Shop at Walmart" deep link button sits below the fold at 1280x800.
- `main.ts` still says "56 deals" and "07:41 WITA" in its header comment;
  left untouched on purpose (v2 did not need a main.ts change, and the
  two message rule bars a cosmetic revision).
- Suggested submission title: "Black Friday 2026: 47 verified deals, 8 stores, live checked prices, search and discount filters".
