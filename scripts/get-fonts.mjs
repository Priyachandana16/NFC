// Fetches Clash Display and Satoshi from fontshare.com into app/fonts/ before dev and build.
// The ITF Free Font License allows self-hosting on our own site, but not sharing the font
// files from a public repository, so they are not committed: this script gets them instead.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "app", "fonts");
const wanted = [
  { family: "clash-display", weight: 500, file: "ClashDisplay-Medium.woff2" },
  { family: "satoshi", weight: 400, file: "Satoshi-Regular.woff2" },
  { family: "satoshi", weight: 500, file: "Satoshi-Medium.woff2" },
];

mkdirSync(dir, { recursive: true });
const missing = wanted.filter((f) => !existsSync(join(dir, f.file)));
if (missing.length === 0) process.exit(0);

for (const f of missing) {
  const css = await (await fetch(`https://api.fontshare.com/v2/css?f[]=${f.family}@${f.weight}&display=swap`)).text();
  const block = css.split("@font-face").find((b) => b.includes(`font-weight: ${f.weight};`));
  const url = block?.match(/url\('([^']+\.woff2)'\)/)?.[1];
  if (!url) throw new Error(`Font not found on fontshare: ${f.family} ${f.weight}`);
  const res = await fetch(url.startsWith("//") ? `https:${url}` : url);
  if (!res.ok) throw new Error(`Font download failed (${res.status}): ${f.file}`);
  writeFileSync(join(dir, f.file), Buffer.from(await res.arrayBuffer()));
  console.log(`font: ${f.file}`);
}
