const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { Marked } = require("marked");
const config = require("../site.config");
const { generateFeaturedSvg } = require("./svg-generator");
const {
  renderHomePage,
  renderCategoryPage,
  renderPostPage,
  renderAboutPage,
  renderPrivacyPage,
  render404Page,
  urlFor,
  absUrl,
} = require("./templates");

const ROOT = path.resolve(__dirname, "..");
const POSTS_DIR = path.join(ROOT, "content", "posts");
const DIST_DIR = path.join(ROOT, "dist");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const full = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content, "utf8");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createMarkdownParser() {
  const marked = new Marked();
  const renderer = {
    code({ text, lang }) {
      const language = (lang || "text").trim();
      return `<div class="code-block-wrap">
  <div class="code-block-header">
    <span>${escapeHtml(language)}</span>
    <button type="button" class="copy-btn" aria-label="Copy code">Copy</button>
  </div>
  <pre><code class="language-${escapeHtml(language)}">${escapeHtml(text)}</code></pre>
</div>\n`;
    },
    table(token) {
      const headerCells = token.header
        .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
        .join("");
      const rows = token.rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`)
              .join("")}</tr>`
        )
        .join("");
      return `<div class="table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
    },
    link({ href, title, tokens }) {
      let resolvedHref = href || "";
      if (resolvedHref.startsWith("/") && !resolvedHref.startsWith("//")) {
        resolvedHref = urlFor(resolvedHref);
      }
      const text = this.parser.parseInline(tokens);
      const isExternal = /^https?:\/\//i.test(resolvedHref);
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
      const relAttr = isExternal ? ` target="_blank" rel="noopener noreferrer"` : "";
      return `<a href="${escapeHtml(resolvedHref)}"${titleAttr}${relAttr}>${text}</a>`;
    },
  };

  marked.use({ renderer });
  return marked;
}

function countWords(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`|[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function loadPosts(marked) {
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();

  const categoryMap = new Map(config.categories.map((c) => [c.slug, c]));

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const cat = categoryMap.get(data.category);
    if (!cat) {
      throw new Error(`Unknown category "${data.category}" in ${file}`);
    }

    const slug = data.slug || file.replace(/\.md$/, "");
    const url = `/${cat.slug}/${slug}/`;
    const featuredImage = `/assets/images/${slug}.svg`;
    const words = countWords(content);
    const readingTime = `${Math.max(1, Math.ceil(words / 200))} min read`;
    const html = marked.parse(content);

    // Generate custom SVG featured image
    const svg = generateFeaturedSvg({
      title: data.title,
      categoryName: cat.name,
      badge: cat.badge,
      accent: cat.accent,
      subtitle: config.siteName,
    });
    writeOut(`assets/images/${slug}.svg`, svg);

    return {
      title: data.title,
      seoTitle: data.seoTitle || data.title,
      h1: data.h1 || data.title,
      description: data.description,
      slug,
      url,
      category: cat.slug,
      categoryName: cat.name,
      tags: Array.isArray(data.tags) ? data.tags : [],
      date: data.date || "2026-12-01",
      youtubeId: data.youtubeId || "",
      youtubeUrl: data.youtubeUrl || "",
      whatYouWillLearn: Array.isArray(data.whatYouWillLearn) ? data.whatYouWillLearn : [],
      summary: Array.isArray(data.summary) ? data.summary : [],
      faqs: Array.isArray(data.faqs) ? data.faqs : [],
      imageAlt: data.imageAlt || `${data.title} — ${config.siteName} diagram`,
      featuredImage,
      wordCount: words,
      readingTime,
      html,
    };
  });

  // Sort newest first
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return posts;
}

function getRelatedPosts(post, allPosts) {
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const scored = others.map((p) => {
    let score = 0;
    if (p.category === post.category) score += 3;
    const sharedTags = p.tags.filter((t) => post.tags.includes(t));
    score += sharedTags.length * 2;
    return { post: p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.post);
}

function buildSitemap(posts) {
  const urls = [
    { loc: absUrl("/"), priority: "1.0", changefreq: "weekly" },
    { loc: absUrl("/about/"), priority: "0.7", changefreq: "monthly" },
    { loc: absUrl("/privacy-policy/"), priority: "0.5", changefreq: "yearly" },
    ...config.categories.map((c) => ({
      loc: absUrl(`/${c.slug}/`),
      priority: "0.8",
      changefreq: "weekly",
    })),
    ...posts.map((p) => ({
      loc: absUrl(p.url),
      lastmod: p.date,
      priority: "0.9",
      changefreq: "monthly",
    })),
  ];

  const items = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${escapeHtml(u.lastmod)}</lastmod>` : ""}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

function buildRss(posts) {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeHtml(p.title)}</title>
      <link>${escapeHtml(absUrl(p.url))}</link>
      <guid>${escapeHtml(absUrl(p.url))}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <category>${escapeHtml(p.categoryName)}</category>
      <description>${escapeHtml(p.description)}</description>
    </item>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(config.siteName)}</title>
    <link>${escapeHtml(absUrl("/"))}</link>
    <description>${escapeHtml(config.description)}</description>
    <language>en-us</language>
    <atom:link href="${escapeHtml(absUrl("/rss.xml"))}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}

function build() {
  // Clean dist
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  ensureDir(DIST_DIR);

  // Copy static CSS and JS
  writeOut(
    "assets/styles/main.css",
    fs.readFileSync(path.join(ROOT, "src", "styles", "main.css"), "utf8")
  );
  writeOut(
    "assets/js/main.js",
    fs.readFileSync(path.join(ROOT, "src", "js", "main.js"), "utf8")
  );
  writeOut(
    "assets/images/og-default.svg",
    generateFeaturedSvg({
      title: `${config.siteName}: ${config.tagline}`,
      categoryName: "Electronics Education",
      badge: "HIGH VOLTAGE LAB",
      accent: "#F5D93A",
      subtitle: config.siteName,
    })
  );
  writeOut(".nojekyll", "");

  const marked = createMarkdownParser();
  const posts = loadPosts(marked);

  const categoriesWithCounts = config.categories.map((c) => ({
    ...c,
    count: posts.filter((p) => p.category === c.slug).length,
  }));

  // 1. Home page
  writeOut("index.html", renderHomePage(posts, categoriesWithCounts));

  // 2. Category pages
  for (const cat of config.categories) {
    const catPosts = posts.filter((p) => p.category === cat.slug);
    writeOut(`${cat.slug}/index.html`, renderCategoryPage(cat, catPosts));
  }

  // 3. Post pages
  for (const post of posts) {
    const related = getRelatedPosts(post, posts);
    writeOut(`${post.category}/${post.slug}/index.html`, renderPostPage(post, related));
  }

  // 4. About, Privacy Policy, Google Verification & 404
  writeOut("about/index.html", renderAboutPage());
  writeOut("privacy-policy/index.html", renderPrivacyPage());
  writeOut("googlebf1f49175b79f3a1.html", "google-site-verification: googlebf1f49175b79f3a1.html\n");
  writeOut("404.html", render404Page());

  // 5. SEO & Feed files
  writeOut("sitemap.xml", buildSitemap(posts));
  writeOut("rss.xml", buildRss(posts));
  writeOut(
    "robots.txt",
    `User-agent: *\nAllow: /\n\nSitemap: ${absUrl("/sitemap.xml")}\n`
  );

  // 6. Client-side search index
  const searchIndex = posts.map((p) => ({
    title: p.title,
    description: p.description,
    url: urlFor(p.url),
    categoryName: p.categoryName,
    tags: p.tags,
    readingTime: p.readingTime,
  }));
  writeOut("search-index.json", JSON.stringify(searchIndex, null, 2));

  console.log(`Built ${posts.length} posts into ${DIST_DIR}`);
  for (const p of posts) {
    console.log(
      ` - [${p.category}] ${p.slug} (${p.wordCount} words, SEO title: ${p.seoTitle.length} chars, desc: ${p.description.length} chars)`
    );
  }
}

build();
