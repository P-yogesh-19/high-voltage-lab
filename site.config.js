/**
 * High Voltage Lab — Site Configuration
 * -------------------------------------
 * Update your Analytics ID, AdSense IDs, or Custom Domain here,
 * then run `npm run build` (or push to GitHub to auto-deploy).
 */

module.exports = {
  siteName: "High Voltage Lab",
  tagline: "Learn electronics the simple way",
  description:
    "Beginner-friendly electronics tutorials, Digital Electronics truth tables, Arduino & ESP32 projects, and sensor guides for ECE & BTech students.",
  author: "High Voltage Lab",
  language: "en-US",

  // Deployment URL & Base Path
  // For GitHub Pages project site: siteUrl = "https://p-yogesh-19.github.io", basePath = "/high-voltage-lab"
  // For a custom domain (e.g. https://highvoltagelab.com): set siteUrl = "https://highvoltagelab.com", basePath = ""
  siteUrl: "https://p-yogesh-19.github.io",
  basePath: "/high-voltage-lab",

  // Social & Channel Links
  youtubeUrl: "https://www.youtube.com/@highvoltagelab.official",
  youtubeHandle: "@highvoltagelab.official",
  instagramUrl: "https://www.instagram.com/high_voltage_lab/",
  instagramHandle: "@high_voltage_lab",

  // =========================================================================
  // GOOGLE ANALYTICS (GA4) — Replace G-XXXXXXXXXX with your real Measurement ID
  // =========================================================================
  analytics: {
    gaMeasurementId: "G-XXXXXXXXXX",
  },

  // =========================================================================
  // GOOGLE ADSENSE — Replace ca-pub-XXXXXXXXXXXXXXXX and slot IDs with yours
  // =========================================================================
  adsense: {
    enabled: true, // Set to true; placeholder boxes render until real ID is set
    publisherId: "ca-pub-XXXXXXXXXXXXXXXX",
    slots: {
      topBanner: "1111111111",
      inArticle: "2222222222",
      bottomBanner: "3333333333",
    },
  },

  // Categories
  categories: [
    {
      slug: "digital-electronics",
      name: "Digital Electronics",
      shortName: "Digital Electronics",
      description:
        "Master logic gates, K-Maps, adders, multiplexers, clock pulses, and sequential circuits with clear truth tables and step-by-step examples.",
      accent: "#F5D93A",
      badge: "DIGITAL",
    },
    {
      slug: "arduino",
      name: "Arduino",
      shortName: "Arduino",
      description:
        "Learn Arduino Uno, ESP32 Wi-Fi & Bluetooth boards, pinouts, and copy-paste microcontroller code for real-world hardware projects.",
      accent: "#22D3A0",
      badge: "MCU",
    },
    {
      slug: "sensors",
      name: "Sensors",
      shortName: "Sensors",
      description:
        "Interface temperature, humidity, ultrasonic, and analog sensors with Arduino and ESP32 using clean wiring diagrams and tested code.",
      accent: "#FF4D4D",
      badge: "SENSORS",
    },
    {
      slug: "basics",
      name: "Basics",
      shortName: "Basics",
      description:
        "Build rock-solid fundamentals in op-amps, IC 741, voltage, current, and analog building blocks explained in plain everyday language.",
      accent: "#F5D93A",
      badge: "BASICS",
    },
  ],
};
