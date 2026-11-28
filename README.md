# Deal Board: Black Friday 2026, 47 verified deals, 8 stores, live checked prices, search and discount filters

[![bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zebhyrus/black-friday-deal-finder-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zebhyrus/black-friday-deal-finder-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday deal finder. 47 real deals from 8 stores and 8 categories, every price rechecked by hand on 28 Nov 2026 between 08:07 and 08:55 WITA, each deal linking to its own store product page. Each deal shows its sale price next to its usual price, the saving in dollars, the discount percent, the store, and the morning it was checked. Every deal carries an explicit REAL DEAL verdict, and the page also shows three deals the check rejected, as proof the verdict means something. The recheck dropped 16 of the first 56 deals (2 prices did not verify, 14 Amazon deals whose store pages were blocked) and added 7 verified replacements.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network request at runtime: all data lives in `app/data.js`.

Or build the submission output with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What is inside

- `app/data.js`: all 47 deals plus the 3 rejected candidates, each with store, category, sale price, usual price, product page link, check time and verification source. Ten deals carry a flag: the store page showed the sale price but no usual price at this check, so the usual price comes from the earlier check.
- `app/main.js`: hash routing, live search, category / store / discount filters and sorting (biggest discount, lowest price, biggest saving, name).
- `app/views.js`: the board, the deal detail page with the saving math written out, the method panel and the rejected deals panel.
- `screenshots/`: 4 real renders of the running site: cover, an active filter (Electronics, Best Buy, 40% or more), a 390 x 844 phone detail view, and a deal detail page.
- `research-deals-v2.md`: the recheck notes the data was written from (28 Nov 2026, 08:07-08:55 WITA), including the per deal product page URLs and the 16 dropped deals. The first round notes are in `research-deals.md`.

## How a deal earns the badge

The usual price is the price the store itself charged before the sale, read from the store product page itself. The discount is computed from the two prices, never copied from a banner. A deal only earns REAL DEAL when both prices check out and the usual price has a real history at that store. The three rejected candidates in `app/data.js` failed exactly that test: a coat whose store page showed a price of 0 dollars and out of stock, a battery whose live price had no discount at all, and an Amazon deal whose store page was blocked with HTTP 403.

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
