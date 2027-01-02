// Publishes the built site (./out) to Cloudflare in two steps, so visitors never get a page
// whose styles or scripts have not reached their nearest server yet.
//   1. The site as it is now, plus the new files in _next (nothing visible changes).
//   2. The new pages, still with the previous _next files for anyone holding an old page.
// Run with: npm run deploy
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://godwinubani.me";
const OUT = "out";
const WORK = ".deploy";
const LIVE = join(WORK, "live"); // copy of what was published last
const STAGE = join(WORK, "stage");
const wait = (seconds) => new Promise((r) => setTimeout(r, seconds * 1000));

const publish = (dir) => execSync(`npx --yes wrangler@4.177.0 deploy --assets ${dir}`, { stdio: "inherit" });

/**
 * On Windows the build saves the small preload files inside folders (`__next.x/y.txt`),
 * but pages ask for them with dots (`__next.x.y.txt`). This adds the names pages ask for.
 */
function addPreloadNames(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      addPreloadNames(path);
      continue;
    }
    for (const f of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!f.isFile()) continue;
      const file = join(f.parentPath, f.name);
      cpSync(file, join(dir, file.slice(dir.length + 1).replaceAll(/[\\/]/g, ".")));
    }
  }
}

/** Copies `base`, then adds the _next files and pictures of `extra` without replacing anything. */
function stage(base, extra) {
  rmSync(STAGE, { recursive: true, force: true });
  cpSync(base, STAGE, { recursive: true });
  for (const part of ["_next", "images"]) {
    cpSync(join(extra, part), join(STAGE, part), { recursive: true, force: false });
  }
}

/** Waits until every new file answers in several rounds in a row. */
async function untilEverywhere(files) {
  let good = 0;
  for (let round = 0; round < 40 && good < 4; round++) {
    const ok = await Promise.all(
      files.map((f) => fetch(`${SITE}/${f}`, { method: "HEAD" }).then((r) => r.ok, () => false)),
    );
    good = ok.every(Boolean) ? good + 1 : 0;
    await wait(5);
  }
  if (good < 4) throw new Error("The new files did not reach Cloudflare. The old pages are still live and working.");
}

if (!existsSync(join(OUT, "index.html"))) throw new Error("Build the site first: npm run build");
addPreloadNames(OUT);
mkdirSync(WORK, { recursive: true });

if (existsSync(LIVE)) {
  const fresh = ["_next", "images"]
    .flatMap((part) => readdirSync(join(OUT, part), { recursive: true, withFileTypes: true }))
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name).slice(OUT.length + 1).replaceAll("\\", "/"))
    .filter((f) => /\.(css|js|woff2|webp|jpg|png)$/.test(f) && !existsSync(join(LIVE, f)));
  if (fresh.length) {
    console.log(`Step 1 of 2: sending ${fresh.length} new files ahead of the pages`);
    stage(LIVE, OUT);
    publish(STAGE);
    await wait(45);
    await untilEverywhere(fresh);
  }
  stage(OUT, LIVE);
} else {
  stage(OUT, OUT);
}

console.log("Step 2 of 2: switching the pages");
publish(STAGE);
rmSync(LIVE, { recursive: true, force: true });
cpSync(OUT, LIVE, { recursive: true });
