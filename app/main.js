// The deal finder: hash routes, live search, filters and sort. The deals
// are in data.js, so the site needs no network to show them; each deal links
// out to its store.
//
//   #/                                  the board, biggest discount first
//   #/?q=dyson&cat=Electronics&store=Best%20Buy&min=50&sort=discount
//                                       the board with filters applied
//   #/deal/<id>                        one deal, with its verdict and math
//
// Filter state lives in the hash, so a filtered view is a link you can
// share and a screenshot can show a filter actually in use. Changing a
// control updates the hash, and the hash drives the render, so back and
// forward work. window.__shotReady is false while a page renders and true
// once it is on screen, so a screenshot script knows when to capture.

import { deals, rejected } from "./data.js";
import { deal, list, missing, percentOff, rows, saveAmount } from "./views.js";

const app = document.getElementById("app");

function parseHash() {
  const raw = location.hash.replace(/^#/, "");
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart || "");
  return {
    path: pathPart || "/",
    q: params.get("q") || "",
    cat: params.get("cat") || "",
    store: params.get("store") || "",
    min: params.get("min") || "",
    sort: params.get("sort") || "discount",
  };
}

function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.store) params.set("store", state.store);
  if (state.min) params.set("min", state.min);
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  return "#/" + (query ? "?" + query : "");
}

export function applyFilters(all, state) {
  const q = state.q.trim().toLowerCase();
  const min = state.min === "" ? 0 : Number(state.min);
  const kept = all.filter((d) => {
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat !== "" && d.category !== state.cat) return false;
    if (state.store !== "" && d.store !== state.store) return false;
    if (percentOff(d) < min) return false;
    return true;
  });
  const sorted = [...kept];
  if (state.sort === "price") sorted.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  else if (state.sort === "save") sorted.sort((a, b) => saveAmount(b) - saveAmount(a));
  else if (state.sort === "name") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else sorted.sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
  return sorted;
}

function render() {
  window.__shotReady = false;
  const state = parseHash();
  const match = state.path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Board`;
    app.innerHTML = found
      ? deal(found, deals.filter((d) => d.category === found.category).sort((a, b) => percentOff(b) - percentOff(a)))
      : missing();
  } else {
    document.title = "Deal Board | Black Friday 2026";
    const shown = applyFilters(deals, state);
    app.innerHTML = list(deals, state, shown, rejected);
    const q = app.querySelector("#q");
    const cat = app.querySelector("#cat");
    const store = app.querySelector("#store");
    const mind = app.querySelector("#mind");
    const sort = app.querySelector("#sort");
    const grid = () => app.querySelector(".grid, .empty");
    const push = () => {
      const next = stateToHash({
        q: q.value.trim(),
        cat: cat.value,
        store: store.value,
        min: mind.value,
        sort: sort.value,
      });
      if (location.hash !== next) history.replaceState(null, "", next);
      const fresh = applyFilters(deals, parseHash());
      const target = grid();
      const holder = document.createElement("div");
      holder.innerHTML = rows(fresh);
      target.replaceWith(holder.firstElementChild);
      const count = app.querySelector("#count");
      if (count) count.textContent = `${fresh.length} of ${deals.length} deals shown`;
    };
    q.addEventListener("input", push);
    cat.addEventListener("change", push);
    store.addEventListener("change", push);
    mind.addEventListener("change", push);
    sort.addEventListener("change", push);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
