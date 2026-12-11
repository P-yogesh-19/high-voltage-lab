const config = require("../site.config");

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function urlFor(path) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${config.basePath}${clean}`;
}

function absUrl(path) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${config.siteUrl}${config.basePath}${clean}`;
}

function renderAnalyticsHead() {
  const id = config.analytics && config.analytics.gaMeasurementId;
  return `
  <!-- =======================================================================
       GOOGLE ANALYTICS (GA4) — Replace ${esc(id)} in site.config.js
       ======================================================================= -->
  <!--
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(id)}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${esc(id)}');
  </script>
  -->`;
}

function renderAdsenseHead() {
  const pubId = config.adsense && config.adsense.publisherId;
  return `
  <!-- =======================================================================
       GOOGLE ADSENSE — Replace ${esc(pubId)} in site.config.js
       ======================================================================= -->
  <!--
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(pubId)}" crossorigin="anonymous"></script>
  -->`;
}

function renderAdSlot(slotName) {
  if (!config.adsense || !config.adsense.enabled) return "";
  const pubId = config.adsense.publisherId;
  const slotId = (config.adsense.slots && config.adsense.slots[slotName]) || "0000000000";
  const isPlaceholder = pubId.includes("XXXX");
  if (isPlaceholder) {
    return `
    <!-- GOOGLE ADSENSE SLOT (${esc(slotName)}): Replace publisherId & slotId in site.config.js -->
    <div class="ad-slot" aria-label="Advertisement placeholder">
      <span>AdSense Slot (${esc(slotName)}) — Configure <code>${esc(pubId)}</code> in <code>site.config.js</code></span>
    </div>`;
  }
  return `
  <div class="ad-slot">
    <ins class="adsbygoogle"
      style="display:block"
      data-ad-client="${esc(pubId)}"
      data-ad-slot="${esc(slotId)}"
      data-ad-format="auto"
      data-full-width-responsive="true"></ins>
    <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
  </div>`;
}

function renderLayout({
  title,
  description,
  canonicalPath,
  ogType = "website",
  ogImage = "/assets/images/og-default.svg",
  activeNav = "",
  schemas = [],
  content = "",
}) {
  const canonicalUrl = absUrl(canonicalPath);
  const ogImageUrl = absUrl(ogImage);
  const schemaScripts = schemas
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s)}</script>`
    )
    .join("\n  ");

  const navItems = [
    { label: "Home", path: "/", key: "home" },
    { label: "Digital Electronics", path: "/digital-electronics/", key: "digital-electronics" },
    { label: "Arduino", path: "/arduino/", key: "arduino" },
    { label: "Sensors", path: "/sensors/", key: "sensors" },
    { label: "Basics", path: "/basics/", key: "basics" },
    { label: "About", path: "/about/", key: "about" },
  ];

  const desktopLinks = navItems
    .map(
      (n) =>
        `<a class="nav-link${activeNav === n.key ? " active" : ""}" href="${urlFor(n.path)}">${esc(n.label)}</a>`
    )
    .join("");

  const mobileLinks = navItems
    .map(
      (n) =>
        `<a class="nav-link${activeNav === n.key ? " active" : ""}" href="${urlFor(n.path)}">${esc(n.label)}</a>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#0B0B0B">

  <!-- Open Graph -->
  <meta property="og:site_name" content="${esc(config.siteName)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImageUrl)}">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImageUrl)}">

  <link rel="alternate" type="application/rss+xml" title="${esc(config.siteName)} RSS Feed" href="${urlFor("/rss.xml")}">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>">
  <link rel="stylesheet" href="${urlFor("/assets/styles/main.css")}">
  ${schemaScripts}
  ${renderAnalyticsHead()}
  ${renderAdsenseHead()}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${urlFor("/")}">
        <span class="brand-bolt" aria-hidden="true">&#9889;</span>
        <span>${esc(config.siteName)}</span>
      </a>

      <nav class="nav-desktop" aria-label="Main navigation">
        ${desktopLinks}
      </nav>

      <div class="header-actions">
        <button type="button" class="btn-icon" data-open-search aria-label="Search tutorials">
          <span aria-hidden="true">&#128269;</span>
          <span>Search</span>
        </button>
        <button type="button" id="nav-toggle" class="btn-icon nav-toggle" aria-expanded="false" aria-controls="nav-mobile" aria-label="Toggle menu">
          &#9776;
        </button>
      </div>
    </div>
    <nav id="nav-mobile" class="nav-mobile" aria-label="Mobile navigation">
      ${mobileLinks}
    </nav>
  </header>

  <main id="main-content">
    ${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2 class="footer-title">&#9889; ${esc(config.siteName)}</h2>
          <p style="color: var(--text-muted); margin: 0 0 0.85rem; max-width: 400px;">
            ${esc(config.tagline)}. Practical electronics, digital logic, Arduino, and sensor tutorials built for ECE/BTech students and beginners.
          </p>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a class="btn btn-youtube" href="${esc(config.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube Channel</a>
            <a class="btn btn-outline" href="${esc(config.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram ${esc(config.instagramHandle)}</a>
          </div>
        </div>
        <div>
          <h3 class="footer-title">Categories</h3>
          <ul class="footer-links">
            ${config.categories
              .map(
                (c) =>
                  `<li><a href="${urlFor(`/${c.slug}/`)}">${esc(c.name)}</a></li>`
              )
              .join("")}
          </ul>
        </div>
        <div>
          <h3 class="footer-title">Resources</h3>
          <ul class="footer-links">
            <li><a href="${urlFor("/about/")}">About High Voltage Lab</a></li>
            <li><a href="${urlFor("/privacy-policy/")}">Privacy Policy</a></li>
            <li><a href="${urlFor("/rss.xml")}">RSS Feed</a></li>
            <li><a href="${urlFor("/sitemap.xml")}">XML Sitemap</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} ${esc(config.siteName)}. All rights reserved.</span>
        <span>Built for ECE &amp; BTech learners</span>
      </div>
    </div>
  </footer>

  <!-- Client-Side Search Modal -->
  <div id="search-modal" class="search-modal" role="dialog" aria-modal="true" aria-label="Search tutorials" data-search-url="${urlFor("/search-index.json")}">
    <div class="search-dialog">
      <div class="search-input-row">
        <span aria-hidden="true">&#128269;</span>
        <input id="search-input" type="search" placeholder="Search ESP32, K-Map, Clock Pulse, DHT11, Op-Amp..." autocomplete="off">
        <button type="button" id="search-close" class="btn-icon" aria-label="Close search">Esc</button>
      </div>
      <div id="search-results" class="search-results"></div>
    </div>
  </div>

  <script src="${urlFor("/assets/js/main.js")}" defer></script>
</body>
</html>`;
}

function renderPostCard(post) {
  const pillClass =
    post.category === "arduino"
      ? "pill-green"
      : post.category === "sensors"
      ? "pill-red"
      : "pill-yellow";
  return `
  <article class="card">
    <a class="card-thumb" href="${urlFor(post.url)}">
      <img src="${urlFor(post.featuredImage)}" alt="${esc(post.imageAlt)}" width="1200" height="630" loading="lazy">
    </a>
    <div class="card-body">
      <div class="card-meta">
        <span class="pill ${pillClass}">${esc(post.categoryName)}</span>
        <span>${esc(post.readingTime)}</span>
      </div>
      <h3 class="card-title">
        <a href="${urlFor(post.url)}">${esc(post.title)}</a>
      </h3>
      <p class="card-excerpt">${esc(post.description)}</p>
      <div class="card-footer">
        <a href="${urlFor(post.url)}">Read tutorial &rarr;</a>
      </div>
    </div>
  </article>`;
}

function renderHomePage(posts, categoriesWithCounts) {
  const latest = posts.slice(0, 9);
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.siteName,
    url: absUrl("/"),
    description: config.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absUrl("/")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const content = `
  <section class="hero">
    <div class="container">
      <div class="hero-badge">&#9889; FOR ECE, BTECH &amp; ELECTRONICS BEGINNERS</div>
      <h1><span class="accent-yellow">High Voltage Lab</span> — Learn Electronics the Simple Way</h1>
      <p class="hero-sub">
        Clear, no-fluff tutorials on Digital Electronics, Arduino, ESP32, Sensors, and Analog Basics. Built to help you ace exams and actually build real circuits.
      </p>
      <div class="hero-actions">
        <a class="btn btn-youtube" href="${esc(config.youtubeUrl)}" target="_blank" rel="noopener noreferrer">&#9654; Subscribe on YouTube</a>
        <a class="btn btn-outline" href="${esc(config.instagramUrl)}" target="_blank" rel="noopener noreferrer">Follow ${esc(config.instagramHandle)}</a>
        <button type="button" class="btn btn-primary" data-open-search>&#128269; Search Tutorials</button>
      </div>
      <div class="hero-stats">
        <div><strong>${posts.length}</strong> Complete Guides</div>
        <div><strong>4</strong> Core Tracks</div>
        <div><strong>100%</strong> Free &amp; Beginner-Friendly</div>
      </div>
    </div>
  </section>

  <div class="container">${renderAdSlot("topBanner")}</div>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Latest Electronics Tutorials</h2>
          <p class="section-sub">Step-by-step explanations with truth tables, diagrams, and copy-paste Arduino code.</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${latest.map(renderPostCard).join("")}
      </div>
    </div>
  </section>

  <section class="section" style="border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: rgba(255,255,255,0.01);">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Explore by Category</h2>
          <p class="section-sub">Pick a topic and build your fundamentals from the ground up.</p>
        </div>
      </div>
      <div class="grid grid-4">
        ${categoriesWithCounts
          .map(
            (c) => `
          <a class="cat-card" href="${urlFor(`/${c.slug}/`)}">
            <span class="cat-count">${c.count} ${c.count === 1 ? "Guide" : "Guides"}</span>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.description)}</p>
            <span style="color: var(--green); font-weight:700; font-size:0.88rem;">Browse ${esc(c.shortName)} &rarr;</span>
          </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">Electronics Learning Roadmap</h2>
          <p class="section-sub">New to electronics or preparing for ECE exams? Follow these 4 steps in order.</p>
        </div>
      </div>
      <div class="roadmap-grid">
        <div class="roadmap-step">
          <div class="step-num">Step 01</div>
          <h3>Analog &amp; IC Basics</h3>
          <p>Understand voltage, gain, and classic chips like the IC 741 Op-Amp.</p>
          <a href="${urlFor("/basics/")}">Start Basics &rarr;</a>
        </div>
        <div class="roadmap-step">
          <div class="step-num">Step 02</div>
          <h3>Digital Electronics</h3>
          <p>Master Logic Gates, K-Maps, Adders, MUX/DEMUX, Clock Pulses, and Flip-Flops.</p>
          <a href="${urlFor("/digital-electronics/")}">Explore Digital &rarr;</a>
        </div>
        <div class="roadmap-step">
          <div class="step-num">Step 03</div>
          <h3>Arduino &amp; ESP32</h3>
          <p>Write your first microcontroller code and connect projects to Wi-Fi &amp; Bluetooth.</p>
          <a href="${urlFor("/arduino/")}">Learn Arduino &rarr;</a>
        </div>
        <div class="roadmap-step">
          <div class="step-num">Step 04</div>
          <h3>Sensors &amp; Real Builds</h3>
          <p>Read temperature, humidity, and real-world signals with DHT11 and more.</p>
          <a href="${urlFor("/sensors/")}">Build with Sensors &rarr;</a>
        </div>
      </div>
    </div>
  </section>`;

  return renderLayout({
    title: `${config.siteName} — ${config.tagline}`,
    description: config.description,
    canonicalPath: "/",
    ogType: "website",
    activeNav: "home",
    schemas: [websiteSchema],
    content,
  });
}

function renderCategoryPage(category, posts) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: category.name, item: absUrl(`/${category.slug}/`) },
    ],
  };

  const content = `
  <section class="hero" style="padding: 2.5rem 0 2rem;">
    <div class="container">
      <div class="breadcrumbs">
        <a href="${urlFor("/")}">Home</a> <span>/</span> <span>${esc(category.name)}</span>
      </div>
      <h1><span class="accent-yellow">${esc(category.name)}</span> Tutorials</h1>
      <p class="hero-sub" style="margin-bottom:0;">${esc(category.description)}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="grid grid-3">
        ${posts.map(renderPostCard).join("")}
      </div>
    </div>
  </section>`;

  return renderLayout({
    title: `${category.name} Tutorials | ${config.siteName}`,
    description: category.description,
    canonicalPath: `/${category.slug}/`,
    activeNav: category.slug,
    schemas: [breadcrumbSchema],
    content,
  });
}

function renderPostPage(post, relatedPosts) {
  const postAbsUrl = absUrl(post.url);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
        { "@type": "ListItem", position: 2, name: post.categoryName, item: absUrl(`/${post.category}/`) },
        { "@type": "ListItem", position: 3, name: post.title, item: postAbsUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: absUrl(post.featuredImage),
      author: {
        "@type": "Organization",
        name: config.siteName,
        url: config.youtubeUrl,
      },
      publisher: {
        "@type": "Organization",
        name: config.siteName,
      },
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: { "@type": "WebPage", "@id": postAbsUrl },
    },
  ];

  if (post.youtubeId) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: post.title,
      description: post.description,
      thumbnailUrl: `https://i.ytimg.com/vi/${post.youtubeId}/hqdefault.jpg`,
      uploadDate: post.date,
      embedUrl: `https://www.youtube.com/embed/${post.youtubeId}`,
      contentUrl: post.youtubeUrl || `https://www.youtube.com/shorts/${post.youtubeId}`,
    });
  }

  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  const videoBlock = post.youtubeId
    ? `
    <div class="video-box">
      <button type="button" class="video-facade" data-video-id="${esc(post.youtubeId)}" data-video-title="${esc(post.title)}" aria-label="Play YouTube video: ${esc(post.title)}">
        <img src="https://i.ytimg.com/vi/${esc(post.youtubeId)}/hqdefault.jpg" alt="Watch ${esc(post.title)} on High Voltage Lab YouTube" width="480" height="360" loading="eager">
        <span class="video-play-btn" aria-hidden="true"></span>
      </button>
      <div class="video-caption">
        <span>&#9654; Watch the quick video explanation from High Voltage Lab</span>
        <a href="${esc(post.youtubeUrl || `https://www.youtube.com/shorts/${post.youtubeId}`)}" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a>
      </div>
    </div>`
    : "";

  const learnBlock =
    post.whatYouWillLearn && post.whatYouWillLearn.length > 0
      ? `
    <div class="learn-box">
      <h2>What You Will Learn</h2>
      <ul>
        ${post.whatYouWillLearn.map((item) => `<li>${esc(item)}</li>`).join("")}
      </ul>
    </div>`
      : "";

  const summaryBlock =
    post.summary && post.summary.length > 0
      ? `
    <div class="summary-box">
      <h2>Quick Summary</h2>
      <ul>
        ${post.summary.map((item) => `<li>${esc(item)}</li>`).join("")}
      </ul>
    </div>`
      : "";

  const faqBlock =
    post.faqs && post.faqs.length > 0
      ? `
    <section class="faq-section">
      <h2>Frequently Asked Questions</h2>
      ${post.faqs
        .map(
          (f, idx) => `
        <details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary>${esc(f.question)}</summary>
          <div class="faq-answer">${esc(f.answer)}</div>
        </details>`
        )
        .join("")}
    </section>`
      : "";

  const encodedUrl = encodeURIComponent(postAbsUrl);
  const encodedTitle = encodeURIComponent(post.title);

  const shareBlock = `
  <div class="share-box">
    <span class="share-label">Share this guide:</span>
    <a class="share-btn" href="https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
    <a class="share-btn" href="https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}" target="_blank" rel="noopener noreferrer">Telegram</a>
    <a class="share-btn" href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
  </div>`;

  const relatedBlock =
    relatedPosts.length > 0
      ? `
    <section class="section" style="padding-top:1.5rem; border-top:1px solid var(--border);">
      <h2 class="section-title" style="margin-bottom:1.2rem;">Related Tutorials</h2>
      <div class="grid grid-3">
        ${relatedPosts.map(renderPostCard).join("")}
      </div>
    </section>`
      : "";

  const content = `
  <article class="article-container">
    <div class="breadcrumbs">
      <a href="${urlFor("/")}">Home</a>
      <span>/</span>
      <a href="${urlFor(`/${post.category}/`)}">${esc(post.categoryName)}</a>
      <span>/</span>
      <span>${esc(post.title)}</span>
    </div>

    <header class="article-header">
      <h1>${esc(post.h1 || post.title)}</h1>
      <div class="article-meta">
        <span class="pill pill-yellow">${esc(post.categoryName)}</span>
        <span>Published: ${esc(post.date)}</span>
        <span>${esc(post.readingTime)}</span>
        <span>By ${esc(config.siteName)}</span>
      </div>
    </header>

    ${videoBlock}

    <figure class="featured-image">
      <img src="${urlFor(post.featuredImage)}" alt="${esc(post.imageAlt)}" width="1200" height="630" loading="lazy">
    </figure>

    ${learnBlock}
    ${renderAdSlot("inArticle")}

    <div class="prose">
      ${post.html}
    </div>

    ${summaryBlock}
    ${shareBlock}
    ${faqBlock}
    ${renderAdSlot("bottomBanner")}
    ${relatedBlock}
  </article>`;

  return renderLayout({
    title: post.seoTitle,
    description: post.description,
    canonicalPath: post.url,
    ogType: "article",
    ogImage: post.featuredImage,
    activeNav: post.category,
    schemas,
    content,
  });
}

function renderAboutPage() {
  const content = `
  <article class="article-container">
    <div class="breadcrumbs">
      <a href="${urlFor("/")}">Home</a> <span>/</span> <span>About</span>
    </div>
    <header class="article-header">
      <h1>About <span style="color:var(--yellow);">High Voltage Lab</span></h1>
      <p class="hero-sub">Learn electronics the simple way — built for ECE, BTech students, and curious beginners.</p>
    </header>
    <div class="prose">
      <h2>Our Mission</h2>
      <p>
        Electronics doesn't have to feel like memorizing dry textbook formulas. At <strong>High Voltage Lab</strong>, we break down Digital Electronics, Microcontrollers (Arduino &amp; ESP32), Sensors, and Analog ICs into visual, practical lessons you can actually understand and remember.
      </p>
      <h2>What You Will Find Here</h2>
      <ul>
        <li><strong>Digital Electronics:</strong> Logic gates, Karnaugh Maps (K-Maps), adders, multiplexers, clock pulses, and sequential circuits with clear truth tables.</li>
        <li><strong>Arduino &amp; ESP32:</strong> Beginner guides, pinouts, Wi-Fi &amp; Bluetooth projects, and tested copy-paste code.</li>
        <li><strong>Sensors:</strong> Hands-on interfacing tutorials like the DHT11 temperature &amp; humidity sensor.</li>
        <li><strong>Analog Basics:</strong> Classic building blocks like the IC 741 Operational Amplifier explained without heavy jargon.</li>
      </ul>
      <h2>Connect With High Voltage Lab</h2>
      <p>
        Watch bite-sized visual explainers on our <a href="${esc(config.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube channel</a> and follow daily electronics tips on <a href="${esc(config.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram (${esc(config.instagramHandle)})</a>.
      </p>
    </div>
  </article>`;

  return renderLayout({
    title: `About | ${config.siteName}`,
    description: `Learn about ${config.siteName} — ${config.tagline}. Free electronics education for ECE/BTech students and beginners.`,
    canonicalPath: "/about/",
    activeNav: "about",
    content,
  });
}

function render404Page() {
  const content = `
  <section class="error-page container">
    <p class="error-code">404</p>
    <h1 style="margin:0.5rem 0 0.75rem;">Circuit Open — Page Not Found</h1>
    <p style="color:var(--text-muted); max-width:520px; margin:0 auto 1.75rem;">
      Looks like this trace leads to nowhere. Try searching for a tutorial or jump back to the High Voltage Lab homepage.
    </p>
    <div style="display:flex; justify-content:center; gap:0.85rem; flex-wrap:wrap;">
      <a class="btn btn-primary" href="${urlFor("/")}">Back to Home</a>
      <button type="button" class="btn btn-outline" data-open-search>Search Tutorials</button>
    </div>
  </section>`;

  return renderLayout({
    title: `404 — Page Not Found | ${config.siteName}`,
    description: "The requested page could not be found on High Voltage Lab.",
    canonicalPath: "/404.html",
    content,
  });
}

function renderPrivacyPage() {
  const content = `
  <article class="article-container">
    <div class="breadcrumbs">
      <a href="${urlFor("/")}">Home</a> <span>/</span> <span>Privacy Policy</span>
    </div>
    <header class="article-header">
      <h1>Privacy Policy — <span style="color:var(--yellow);">${esc(config.siteName)}</span></h1>
      <p class="hero-sub">Last updated: ${new Date().toISOString().slice(0, 10)}</p>
    </header>
    <div class="prose">
      <h2>1. Information We Collect</h2>
      <p>
        <strong>${esc(config.siteName)}</strong> is a free educational website. We do not require user accounts or collect personal information directly on this static site.
      </p>
      <h2>2. Analytics &amp; Cookies (Google Analytics)</h2>
      <p>
        We use Google Analytics (GA4) to understand which electronics tutorials are most helpful to students (such as page views and general device/country statistics). Google Analytics may set cookies in your browser. You can opt out anytime using browser cookie settings or the Google Analytics Opt-out Browser Add-on.
      </p>
      <h2>3. Advertising (Google AdSense)</h2>
      <p>
        We may display advertisements served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
      </p>
      <h2>4. Embedded YouTube Videos</h2>
      <p>
        Tutorials include embedded YouTube videos using privacy-enhanced mode (<code>youtube-nocookie.com</code>), which only loads when you click play.
      </p>
      <h2>5. Contact Us</h2>
      <p>
        For questions or feedback, reach out via our <a href="${esc(config.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube channel</a> or <a href="${esc(config.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram (${esc(config.instagramHandle)})</a>.
      </p>
    </div>
  </article>`;

  return renderLayout({
    title: `Privacy Policy | ${config.siteName}`,
    description: `Privacy Policy for ${config.siteName} covering Google Analytics, Google AdSense cookies, and embedded YouTube videos.`,
    canonicalPath: "/privacy-policy/",
    content,
  });
}

module.exports = {
  renderHomePage,
  renderCategoryPage,
  renderPostPage,
  renderAboutPage,
  renderPrivacyPage,
  render404Page,
  urlFor,
  absUrl,
};
