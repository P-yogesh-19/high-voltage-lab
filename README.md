# ⚡ High Voltage Lab — Electronics Education Blog

Official blog website for **High Voltage Lab** (*"Learn electronics the simple way"*), built for ECE/BTech students and electronics beginners.

- **YouTube:** https://www.youtube.com/@highvoltagelab.official
- **Instagram:** [@high_voltage_lab](https://www.instagram.com/high_voltage_lab/)

---

## Project Structure

```text
high-voltage-lab/
├── content/posts/          # Markdown blog posts (one .md file per post)
├── scripts/
│   ├── build.js            # Static site generator (HTML, sitemap, RSS, search index, SVGs)
│   ├── templates.js        # Page layouts, Schema.org JSON-LD, Analytics & AdSense slots
│   ├── svg-generator.js    # Custom dark-theme featured SVG generator
│   └── verify.js           # Automated SEO & HTML verification script
├── src/
│   ├── styles/main.css     # Dark circuit-grid theme (#0B0B0B, #F5D93A, #22D3A0, #FF4D4D)
│   └── js/main.js          # Client-side search, copy code button, YouTube facade, mobile nav
├── site.config.js          # Central config (URL, basePath, Analytics ID, AdSense IDs)
├── .github/workflows/deploy.yml  # Auto-deploy to GitHub Pages on push to main
└── dist/                   # Generated static site (gitignored, built by CI or npm run build)
```

---

## How to Add a New Blog Post

1. Create a new Markdown file in `content/posts/`, for example:
   `content/posts/11-555-timer-ic-explained.md`
2. Add the frontmatter template at the top of the file:

```yaml
---
title: "555 Timer IC Explained: Astable & Monostable Modes"
seoTitle: "555 Timer IC Explained | High Voltage Lab" # Keep under 60 chars
h1: "555 Timer IC Explained: Pinout, Working & Modes"
description: "Learn how the 555 Timer IC works in astable and monostable modes with pinout, formulas, and breadboard circuit." # Keep under 155 chars
slug: "555-timer-ic-explained"
category: "basics" # One of: digital-electronics | arduino | sensors | basics
tags: ["555 Timer", "IC 555", "Clock Pulse", "Basics"]
date: "2026-12-12"
youtubeId: "" # Optional YouTube video/short ID (e.g. "3kC6FDC8XqA")
youtubeUrl: "" # Optional full YouTube URL
imageAlt: "555 Timer IC 8-pin pinout and astable oscillator diagram"
whatYouWillLearn:
  - "First learning bullet"
  - "Second learning bullet"
summary:
  - "Key takeaway 1"
  - "Key takeaway 2"
faqs:
  - question: "What is the 555 Timer IC used for?"
    answer: "Generating clock pulses, time delays, and PWM signals."
---

Write your 800+ word explanation here using standard Markdown (`##` headings, tables, and fenced code blocks)...
```

3. Build and verify locally (optional):
   ```bash
   npm run build
   npm run verify
   ```
4. Commit and push to `main` — GitHub Actions will automatically build and deploy the new post!

---

## Where to Paste Google Analytics & AdSense IDs

Open **`site.config.js`** in the root folder:

1. **Google Analytics (GA4):**
   Replace `G-XXXXXXXXXX` in `analytics.gaMeasurementId` with your real Measurement ID (e.g. `G-1A2B3C4D5E`), and uncomment the `<script>` block inside `renderAnalyticsHead()` in `scripts/templates.js`.
2. **Google AdSense:**
   Replace `ca-pub-XXXXXXXXXXXXXXXX` in `adsense.publisherId` with your real AdSense Publisher ID, update `adsense.slots` (`topBanner`, `inArticle`, `bottomBanner`) with your Ad Unit IDs, and uncomment the `<script>` block inside `renderAdsenseHead()` in `scripts/templates.js`.

Push to `main` and GitHub Actions will redeploy with your live tracking and ad units.

---

## How to Connect a Custom Domain

1. Buy a domain (e.g., `highvoltagelab.in` or `highvoltagelab.com`).
2. In **`site.config.js`**, update:
   ```js
   siteUrl: "https://highvoltagelab.in",
   basePath: "",
   ```
3. Create a file named `CNAME` inside `dist/` (or add `echo "highvoltagelab.in" > dist/CNAME` in `.github/workflows/deploy.yml` right after `npm run build`).
4. In your domain registrar's DNS settings, add:
   - **A records** pointing `@` to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   - **CNAME record** pointing `www` to `p-yogesh-19.github.io`
5. In your GitHub repo **Settings &rarr; Pages &rarr; Custom domain**, enter your domain and enable **Enforce HTTPS**.
