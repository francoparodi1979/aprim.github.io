#!/usr/bin/env node
/**
 * Runs before every build (npm "prebuild"). Fails the build — so nothing
 * deploys — when the Spanish site has fallen behind the English one:
 *
 *  1. Every English study page (src/content/studies/*.mdx) needs a Spanish
 *     page in src/content/studies/es/.
 *  2. Each Spanish page's `sourceHash` must match the English page's current
 *     title/summary/body. If English text changed, update the Spanish file
 *     to match, then refresh its stamp:
 *       node scripts/check-translations.mjs --stamp <slug>
 *  3. Every trial in PORTFOLIO (src/lib/content/portfolio.ts) needs a
 *     Spanish card title in TITLE_ES (src/lib/content/portfolio-es.ts).
 *
 * Page copy outside the study files lives in src/views/*View.tsx as
 * { en, es } objects; TypeScript fails the build if an `es` entry is missing.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { englishHash, readSourceHash, stampSourceHash } from "./translations.mjs";

const STUDIES = "src/content/studies";
const ES = join(STUDIES, "es");

const args = process.argv.slice(2);
if (args[0] === "--stamp") {
  const slugs = args.length > 1 ? args.slice(1) : readdirSync(ES).map((f) => f.replace(/\.mdx$/, ""));
  for (const slug of slugs) {
    stampSourceHash(join(ES, `${slug}.mdx`), englishHash(readFileSync(join(STUDIES, `${slug}.mdx`), "utf8")));
    console.log(`Stamped es/${slug}.mdx`);
  }
  process.exit(0);
}

const problems = [];

for (const file of readdirSync(STUDIES).filter((f) => f.endsWith(".mdx"))) {
  const esPath = join(ES, file);
  if (!existsSync(esPath)) {
    problems.push(`Missing Spanish study page: ${esPath} (translate ${join(STUDIES, file)})`);
    continue;
  }
  const want = englishHash(readFileSync(join(STUDIES, file), "utf8"));
  const have = readSourceHash(readFileSync(esPath, "utf8"));
  if (have !== want) {
    problems.push(
      `English text changed since the Spanish translation: ${join(STUDIES, file)} → update ${esPath}, ` +
        `then run: node scripts/check-translations.mjs --stamp ${file.replace(/\.mdx$/, "")}`,
    );
  }
}

const portfolio = readFileSync("src/lib/content/portfolio.ts", "utf8");
const titlesEs = readFileSync("src/lib/content/portfolio-es.ts", "utf8");
for (const [, nct] of portfolio.matchAll(/nct:\s*"(NCT\d+)"/g)) {
  if (!new RegExp(`\\b${nct}:`).test(titlesEs)) {
    problems.push(`Missing Spanish trial-card title for ${nct} in TITLE_ES (src/lib/content/portfolio-es.ts)`);
  }
}

if (problems.length) {
  console.error("\nSpanish site is out of date — build stopped:\n");
  for (const p of problems) console.error(`  • ${p}`);
  console.error("");
  process.exit(1);
}
console.log("Spanish translations are up to date.");
