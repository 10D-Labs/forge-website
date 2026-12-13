// Writes public/_redirects for Cloudflare Pages from the redirect list.
// Runs before every build (npm "prebuild"), so edit src/data/exercise-redirects.json, not _redirects.
import { readFileSync, writeFileSync } from "node:fs";

const exerciseRedirects = JSON.parse(readFileSync(new URL("../src/data/exercise-redirects.json", import.meta.url), "utf8"));
const rules = [
  ["/markdown/about.md", "/markdown/home.md"],
  ...exerciseRedirects.map(({ source, destination }) => [source, destination]),
];
writeFileSync(new URL("../public/_redirects", import.meta.url), rules.map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n");
console.log(`_redirects: ${rules.length} rules`);
