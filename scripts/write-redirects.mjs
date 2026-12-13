// Writes public/_redirects for Cloudflare from the list below. Runs before every build (npm "prebuild").
// Old exercise-library URLs are left to 404 on purpose so search engines drop them.
import { writeFileSync } from "node:fs";

const rules = [
  ["/markdown/about.md", "/markdown/home.md"],
];
writeFileSync(new URL("../public/_redirects", import.meta.url), rules.map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n");
console.log(`_redirects: ${rules.length} rules`);
