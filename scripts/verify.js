const fs = require("fs");
const path = require("path");

const DIST_DIR = path.resolve(__dirname, "..", "dist");
const requiredFiles = [
  "index.html",
  "about/index.html",
  "privacy-policy/index.html",
  "404.html",
  "digital-electronics/index.html",
  "arduino/index.html",
  "sensors/index.html",
  "basics/index.html",
  "sitemap.xml",
  "robots.txt",
  "rss.xml",
  "search-index.json",
  "assets/styles/main.css",
  "assets/js/main.js",
  "assets/images/og-default.svg",
];

let errors = 0;

for (const f of requiredFiles) {
  const full = path.join(DIST_DIR, f);
  if (!fs.existsSync(full)) {
    console.error(`MISSING: ${f}`);
    errors++;
  }
}

// Verify all HTML files have exactly one <h1>, title, meta description, canonical, and og:title
function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkHtml(full));
    else if (entry.name.endsWith(".html") && !entry.name.startsWith("google")) results.push(full);
  }
  return results;
}

const htmlFiles = walkHtml(DIST_DIR);
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(DIST_DIR, file);
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) {
    console.error(`H1 COUNT ERROR (${h1Matches.length}) in ${rel}`);
    errors++;
  }
  if (!/<title>[^<]+<\/title>/.test(html)) {
    console.error(`MISSING <title> in ${rel}`);
    errors++;
  }
  if (!/<meta name="description" content="[^"]+">/.test(html)) {
    console.error(`MISSING meta description in ${rel}`);
    errors++;
  }
  if (!/<link rel="canonical" href="[^"]+">/.test(html)) {
    console.error(`MISSING canonical in ${rel}`);
    errors++;
  }
  if (!/<meta property="og:title" content="[^"]+">/.test(html)) {
    console.error(`MISSING og:title in ${rel}`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Verification failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Verification passed: ${htmlFiles.length} HTML pages and all SEO/feed files checked.`);
