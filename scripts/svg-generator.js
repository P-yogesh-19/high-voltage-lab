/**
 * Generates custom, dark-theme SVG featured images (1200x630)
 * for every post and the default Open Graph card.
 * Zero external copyrighted images, ultra-fast loading.
 */

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text, maxCharsPerLine) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxCharsPerLine && current) {
      lines.push(current.trim());
      current = w;
    } else {
      current = (current + " " + w).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines.slice(0, 3);
}

function generateFeaturedSvg({ title, categoryName, badge, accent = "#F5D93A", subtitle = "High Voltage Lab" }) {
  const lines = wrapLines(title, 28);
  const titleYStart = lines.length === 1 ? 310 : lines.length === 2 ? 275 : 245;
  const titleTspans = lines
    .map(
      (line, idx) =>
        `<tspan x="84" dy="${idx === 0 ? 0 : 68}">${escapeXml(line)}</tspan>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="82%" cy="22%" r="55%">
      <stop offset="0%" stop-color="${escapeXml(accent)}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0B0B0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0B0B0B"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Decorative PCB Traces -->
  <g fill="none" stroke="${escapeXml(accent)}" stroke-opacity="0.28" stroke-width="2.5">
    <path d="M 860 90 H 1040 L 1090 140 V 260"/>
    <path d="M 920 530 H 1080 L 1130 480 V 350"/>
    <path d="M 84 540 H 420 L 455 505 H 640"/>
  </g>
  <g fill="${escapeXml(accent)}" fill-opacity="0.6">
    <circle cx="860" cy="90" r="5"/>
    <circle cx="1090" cy="260" r="6"/>
    <circle cx="920" cy="530" r="5"/>
    <circle cx="1130" cy="350" r="6"/>
    <circle cx="640" cy="505" r="5"/>
  </g>

  <!-- Stylized IC / Waveform Motif -->
  <g transform="translate(880, 195)">
    <rect x="0" y="0" width="210" height="210" rx="18" fill="#141418" stroke="${escapeXml(accent)}" stroke-width="2.5" stroke-opacity="0.7"/>
    <path d="M 28 115 H 62 L 62 70 H 105 V 145 H 148 V 75 H 182" fill="none" stroke="#22D3A0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-18" y1="45" x2="0" y2="45" stroke="${escapeXml(accent)}" stroke-width="4"/>
    <line x1="-18" y1="105" x2="0" y2="105" stroke="${escapeXml(accent)}" stroke-width="4"/>
    <line x1="-18" y1="165" x2="0" y2="165" stroke="${escapeXml(accent)}" stroke-width="4"/>
    <line x1="210" y1="45" x2="228" y2="45" stroke="${escapeXml(accent)}" stroke-width="4"/>
    <line x1="210" y1="105" x2="228" y2="105" stroke="${escapeXml(accent)}" stroke-width="4"/>
    <line x1="210" y1="165" x2="228" y2="165" stroke="${escapeXml(accent)}" stroke-width="4"/>
  </g>

  <!-- Category Pill -->
  <rect x="84" y="108" width="260" height="40" rx="20" fill="${escapeXml(accent)}" fill-opacity="0.16" stroke="${escapeXml(accent)}" stroke-opacity="0.5"/>
  <text x="214" y="134" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="16" font-weight="800" fill="${escapeXml(accent)}" letter-spacing="1.5">${escapeXml((badge || categoryName).toUpperCase())}</text>

  <!-- Title -->
  <text x="84" y="${titleYStart}" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="54" font-weight="800" fill="#FFFFFF" letter-spacing="-1">${titleTspans}</text>

  <!-- Brand Footer -->
  <text x="84" y="510" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="22" font-weight="700" fill="#22D3A0">&#9889; ${escapeXml(subtitle)}</text>
  <text x="84" y="575" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="17" fill="#8A8A9B">Learn electronics the simple way &#8226; youtube.com/@highvoltagelab.official</text>
</svg>`;
}

module.exports = { generateFeaturedSvg };
