// Builds public/intro.js from 3d/ and gives it a new version.
// The version is part of the file's address, so browsers never keep showing an old one.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

await build({ entryPoints: ["3d/main.js"], bundle: true, minify: true, format: "iife", target: "es2020", outfile: "public/intro.js" });
const version = createHash("sha256").update(readFileSync("public/intro.js")).digest("hex").slice(0, 10);
writeFileSync("lib/intro-version.ts", `// Written by scripts/build-3d.mjs. Do not edit.\nexport const introVersion = "${version}";\n`);
console.log("intro.js", version);
