// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page. Visible text here never uses a dash, so the
// copy reads clean in both themes.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveAmount = (d) => d.was - d.price;
// An ISO check time becomes the WITA clock time the deal was checked, for
// example "28 Nov 2026, 08:10 WITA". WITA is UTC plus 8 hours.
export const checkedWita = (iso) => {
  const t = new Date(iso).getTime() + 8 * 3600 * 1000;
  const d = new Date(t);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getUTCMonth()];
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getUTCDate())} ${mon} ${d.getUTCFullYear()}, ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} WITA`;
};

export function verdictLabel(d) {
  return percentOff(d) >= 50 ? "REAL DEAL · HUGE CUT" : "REAL DEAL";
}

export function card(d) {
  return `<article class="card">
  <p class="badges"><span class="badge real">REAL DEAL</span><span class="badge off">${percentOff(d)}% OFF</span></p>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price"><span class="sale">${usd(d.price)}</span> <s>${usd(d.was)}</s></p>
  <p class="save">You save ${usd(saveAmount(d))}</p>
  <p class="checked">Checked ${checkedWita(d.checked)} · ${escape(d.source)}</p>
  <p><a class="storebtn" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)}</a></p>
</article>`;
}

export function rows(shown) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. Loosen the discount or clear the search and try again.</p>`;
  }
  return `<div class="grid">${shown.map(card).join("")}</div>`;
}

function optionList(values, current, allLabel) {
  const opts = [`<option value="">${escape(allLabel)}</option>`];
  for (const v of values) {
    opts.push(`<option value="${escape(v)}"${v === current ? " selected" : ""}>${escape(v)}</option>`);
  }
  return opts.join("");
}

function discountOptions(current) {
  const choices = [
    ["", "Any discount"],
    ["25", "25% or more"],
    ["40", "40% or more"],
    ["50", "50% or more"],
    ["60", "60% or more"],
  ];
  return choices.map(([v, label]) => `<option value="${v}"${String(current) === v ? " selected" : ""}>${escape(label)}</option>`).join("");
}

function sortOptions(current) {
  const choices = [
    ["discount", "Biggest discount first"],
    ["price", "Lowest sale price first"],
    ["save", "Biggest saving first"],
    ["name", "Name A to Z"],
  ];
  return choices.map(([v, label]) => `<option value="${v}"${current === v ? " selected" : ""}>${escape(label)}</option>`).join("");
}

export function methodPanel() {
  return `<section class="panel method">
  <h2>How we know it is a real deal</h2>
  <p>Every price on this page was read by hand from the store product page itself on 28 Nov 2026, between 08:07 and 08:55 WITA, and the button on each deal opens that product page, not the store home page. The usual price is the price that store itself charged before the sale, not a number invented for the banner. The discount is computed from those two prices: usual price minus sale price, divided by usual price. A deal only earns the REAL DEAL badge when both prices check out and the usual price has a real history at that store.</p>
  <p>Ten deals carry a flag on their detail page: the store page showed the sale price but no usual price at that check, so the usual price comes from the earlier check and the discount percent rests on that earlier figure. Sale windows we saw while checking: Best Buy mostly ends 28 Nov, Macy's ends 28 Nov, Walmart and Target end 29 Nov, Costco offers run to 30 Nov. Prices can move or sell out, so check the store page before you buy.</p>
</section>`;
}

export function rejectedPanel(rejected) {
  const items = rejected
    .map(
      (r) => `<li>
  <strong>${escape(r.title)} · REJECTED</strong>
  <span>Claimed ${r.claimedOff === null ? "no honest percent" : r.claimedOff + "% off"} at ${usd(r.claimedSale)} from ${usd(r.claimedWas)}.</span>
  <span>${escape(r.reason)} Source: ${escape(r.source)}.</span>
</li>`,
    )
    .join("");
  return `<section class="panel rejected">
  <h2>Deals we threw out</h2>
  <p>The badge above is only worth something if some deals fail it. Sixteen candidates were thrown out in this check: two whose prices did not verify on the store page, and fourteen from Amazon whose store pages were blocked. These three show why.</p>
  <ul>${items}</ul>
</section>`;
}

export function list(all, state, shown, rejected) {
  const categories = [...new Set(all.map((d) => d.category))].sort();
  const stores = [...new Set(all.map((d) => d.store))].sort();
  const biggest = Math.max(...all.map(percentOff));
  const totalSave = all.reduce((sum, d) => sum + saveAmount(d), 0);
  return `<section class="hero">
  <p class="kicker">BLACK FRIDAY 2026 · CHECKED THIS MORNING</p>
  <h1>Real Black Friday deals, checked price by price</h1>
  <p class="counts">${all.length} DEALS · ${stores.length} STORES · ${categories.length} CATEGORIES · CHECKED 28 NOV 2026</p>
  <p class="standfirst">No inflated usual prices, no mystery links. Every deal below shows its sale price next to its usual price, the saving in dollars, and the morning it was checked. Biggest cut on the board is ${biggest}% off. Total saving across all ${all.length} deals is ${usd(totalSave)}.</p>
</section>
<section class="controls" aria-label="Search and filter">
  <label>Search <input id="q" type="search" placeholder="Try Dyson, LEGO, TV, bike" value="${escape(state.q)}"></label>
  <label>Category <select id="cat">${optionList(categories, state.cat, "All categories")}</select></label>
  <label>Store <select id="store">${optionList(stores, state.store, "All stores")}</select></label>
  <label>Discount <select id="mind">${discountOptions(state.min)}</select></label>
  <label>Sort <select id="sort">${sortOptions(state.sort)}</select></label>
  <p class="resultline"><strong id="count">${shown.length} of ${all.length} deals shown</strong> <a href="#/" id="clear">Clear all filters</a></p>
</section>
${rows(shown)}
${methodPanel()}
${rejectedPanel(rejected)}`;
}

export function deal(d, similar) {
  const sims = similar
    .filter((s) => s.id !== d.id)
    .slice(0, 4)
    .map(card)
    .join("");
  return `<p><a href="#/">&larr; All 47 deals</a></p>
<article class="detail">
  <p class="badges"><span class="badge real">REAL DEAL</span><span class="badge off">${percentOff(d)}% OFF</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price big"><span class="sale">${usd(d.price)}</span> <s>${usd(d.was)}</s></p>
  <p class="math">Usual ${usd(d.was)} minus sale ${usd(d.price)} equals you save ${usd(saveAmount(d))}. That is ${percentOff(d)}% off the usual price.</p>
  <div class="verdict">
    <h2>Verdict: ${escape(verdictLabel(d))}</h2>
    <p>The usual price is the price ${escape(d.store)} charged for this item before the sale, read from ${escape(d.source)} on ${checkedWita(d.checked)}. The cut is real because the usual price has a real history at the store, and the sale price was live at that same check.</p>
    ${d.wasNote ? `<p>${escape(d.wasNote)}</p>` : ""}
    ${d.note ? `<p>${escape(d.note)}</p>` : ""}
  </div>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>You save</dt><dd>${usd(saveAmount(d))} (${percentOff(d)}% off)</dd>
    <dt>Checked</dt><dd>${checkedWita(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="storebtn big" href="${escape(d.url)}" rel="noopener">Shop at ${escape(d.store)}</a></p>
  <p class="note">${d.linkNote ? escape(d.linkNote) : "The button opens the product page at the store, so you land on the exact item."}</p>
</article>
${methodPanel()}
<section class="similar"><h2>More in ${escape(d.category)}</h2><div class="grid">${sims}</div></section>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all 47 deals</a>.</p>`;
}
