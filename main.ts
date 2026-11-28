// Deal Board, a Black Friday 2026 deal finder built for
// black-friday-deal-finder-01. The site is this directory's app/ folder:
// plain static files a browser opens at app/index.html (ES modules and CSS,
// no build step). Its 56 deals live in app/data.js, every price checked by
// hand on 28 Nov 2026 at 07:41 WITA, each deal carrying its store, its sale
// price, its usual price, its discount, its check time and its source. The
// board runs with no network request: search, category, store and discount
// filters plus sorting all run in the browser against the local data, and
// every deal links out to its store.
//
// This program hands the entry in. It copies app/ and screenshots/ from
// beside this file to /output and writes /output/dossier.json, the summary
// the judge reads (screenshots, the first load's files and bytes, and the
// source), using the vendored make.fun library. Leave
// vendor/makefun-frontend.ts exactly as it is: the scorer requires
// dossier.json to be byte for byte what its own copy writes.
//
// Serve the site locally with `node serve.ts`, then open
// http://localhost:8080. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail fast with a plain message when the screenshots are missing, instead
// of letting the dossier builder report an empty folder.
const shotDir = join(here, "screenshots");
const shotNames = existsSync(shotDir)
  ? readdirSync(shotDir).filter((name) => /\.(png|jpe?g|webp)$/i.test(name)).sort()
  : [];
if (shotNames.length === 0) {
  throw new Error("screenshots/ holds no image: take the 4 shots listed in shots.json first");
}
if (shotNames.length > 4) {
  throw new Error(`screenshots/ holds ${shotNames.length} images, the cap is 4`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB; the dossier text at
// most 160 KiB. buildDossier refuses an entry that breaks any of them.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log(`Deal Board copied to ${out}: ${shotNames.length} screenshots (${shotNames.join(", ")})`);
