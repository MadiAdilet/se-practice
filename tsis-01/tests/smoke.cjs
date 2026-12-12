const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const base = process.env.TSIS_BASE_URL || "http://127.0.0.1:3000/";
const deployed = process.env.TSIS_RELEASE_CHECK === "1";
const environment = deployed ? "Public HTTPS, Chromium" : "Local Chromium";
const axePath = process.env.TSIS_AXE_PATH;
const screenshots = process.env.TSIS_SCREENSHOT_DIR;
const editions = { en: "index.html", kk: "kk.html", ru: "ru.html" };
const stylesheets = ["styles.css", "navigation.css"];

async function run() {
  if (deployed) assert.equal(new URL(base).protocol, "https:");
  const browser = await chromium.launch({
    executablePath: process.env.TSIS_CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    // The public host may use a browser verification step before serving the static files.
    javaScriptEnabled: deployed,
  });
  const checks = [
    ["Navigation", "Load English landing page", "Author is visible", async () => {
      assert.equal((await page.goto(base)).status(), 200);
      assert.equal(await page.locator("h1").innerText(), "Madi Adilet");
    }],
    ["Navigation", "Click the work link", "Work anchor and three cards", async () => {
      await page.locator('.hero a[href="#work"]').click();
      assert.equal(new URL(page.url()).hash, "#work");
      assert.equal(await page.locator("article").count(), 3);
    }],
    ["Language switching", deployed ? "Follow locale links on the public host" : "Follow locale links with scripts disabled", "All editions have the correct lang and current link", async () => {
      for (const [lang, file] of Object.entries(editions)) {
        await page.locator(`nav a[href="${file}"]`).click();
        assert.equal(await page.locator("html").getAttribute("lang"), lang);
        assert.equal(await page.locator("nav [aria-current]").getAttribute("hreflang"), lang);
        assert.equal(await page.locator("article").count(), 3);
      }
    }],
    ["Responsive layout", "Measure every locale at 320px", "No horizontal overflow", async () => {
      await page.setViewportSize({ width: 320, height: 900 });
      for (const file of Object.values(editions)) {
        await page.goto(new URL(file, base).href);
        const root = await page.locator("html").boundingBox();
        assert.equal(root.width, 320);
        for (const box of await page.locator("header, nav, main, article, footer").all()) {
          const bounds = await box.boundingBox();
          assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 321);
        }
      }
    }],
    ["Responsive layout", "Measure desktop cards", "Three cards share one row", async () => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(base);
      const boxes = await Promise.all((await page.locator("article").all()).map(card => card.boundingBox()));
      assert.equal(new Set(boxes.map(box => box.y)).size, 1);
      assert.equal(new Set(boxes.map(box => box.x)).size, 3);
    }],
    ["Links", "Inspect footer destination", "Public author profile", async () => {
      assert.equal(await page.locator("footer a").getAttribute("href"), "https://github.com/MadiAdilet");
    }],
    ["Forms", "Inspect each edition for submitting personal data", "No form or named input", async () => {
      for (const file of Object.values(editions)) {
        await page.goto(new URL(file, base).href);
        assert.equal(await page.locator("form, input[name], textarea, select").count(), 0);
      }
    }],
    ["Accessibility", "Press Tab and Enter on each edition", "Skip link focuses main", async () => {
      for (const file of Object.values(editions)) {
        await page.goto(new URL(file, base).href);
        await page.keyboard.press("Tab");
        assert.equal(await page.locator(":focus").getAttribute("href"), "#main");
        await page.keyboard.press("Enter");
        assert.equal(await page.locator(":focus").getAttribute("id"), "main");
      }
    }],
    ["Browser compatibility", "Load all editions in a fresh Chromium context", "Localized titles and UTF-8", async () => {
      const fresh = await browser.newPage();
      try {
        for (const file of Object.values(editions)) {
          assert.equal((await fresh.goto(new URL(file, base).href)).status(), 200);
          assert.equal(await fresh.evaluate(() => document.characterSet), "UTF-8");
          assert.ok((await fresh.title()).length > 12);
        }
      } finally {
        await fresh.close();
      }
    }],
    ["Error handling", "Request a missing resource", "HTTP 404, followed by successful home load", async () => {
      assert.equal((await page.request.get(new URL("missing-tsis-check.html", base).href)).status(), 404);
      assert.equal((await page.goto(base)).status(), 200);
    }],
    ["Performance", "Measure page plus stylesheets", "Each edition below 32 KiB", async () => {
      let stylesheetBytes = 0;
      for (const stylesheet of stylesheets) {
        const response = await page.request.get(new URL(stylesheet, base).href);
        assert.equal(response.status(), 200);
        stylesheetBytes += (await response.body()).length;
      }
      for (const file of Object.values(editions)) {
        const html = await (await page.request.get(new URL(file, base).href)).body();
        assert.ok(html.length + stylesheetBytes < 32 * 1024);
      }
    }],
    ["Maintainability", "Inspect stylesheet references and menu link styles", "Each edition loads the shared styles and styles its menu", async () => {
      for (const file of Object.values(editions)) {
        await page.goto(new URL(file, base).href);
        assert.deepEqual(await page.locator('link[rel="stylesheet"]').evaluateAll(nodes =>
          nodes.map(node => node.getAttribute("href"))), stylesheets);
        assert.equal(await page.locator(".section-nav a").first().evaluate(link =>
          getComputedStyle(link).textDecorationLine), "none");
      }
    }],
  ];
  if (deployed) checks.push(["Deployed-site", "Load HTML and CSS on the public origin", "HTTPS pages and stylesheet match the release", async () => {
    for (const file of Object.values(editions)) {
      const url = new URL(file, base);
      const response = await page.goto(url.href);
      assert.equal(response.status(), 200);
      assert.equal(new URL(page.url()).origin, url.origin);
      assert.equal(await page.locator("main article").count(), 3);
    }
    for (const stylesheet of stylesheets) {
      const css = await page.request.get(new URL(stylesheet, base).href);
      assert.equal(css.status(), 200);
      assert.match(css.headers()["content-type"], /^text\/css\b/);
      const expected = fs.readFileSync(path.join(__dirname, "../site", stylesheet));
      assert.deepEqual(await css.body(), expected);
    }
  }]);
  if (axePath) checks.push(["Accessibility", "Run axe-core on every locale", "Zero rules violations", async () => {
    const auditPage = await browser.newPage();
    try {
      for (const file of Object.values(editions)) {
        await auditPage.goto(new URL(file, base).href);
        await auditPage.addScriptTag({ path: axePath });
        const violations = await auditPage.evaluate(async () => (await window.axe.run()).violations.map(v => v.id));
        assert.deepEqual(violations, []);
      }
    } finally {
      await auditPage.close();
    }
  }]);
  try {
    for (const [index, [category, steps, expected, check]] of checks.entries()) {
      const id = `T-${String(index + 1).padStart(2, "0")}`;
      try {
        await check();
        console.log(`| ${id} | ${category} | ${steps} | ${expected} | ${expected} | PASS | ${environment} |`);
      } catch (error) {
        console.log(`| ${id} | ${category} | ${steps} | ${expected} | Assertion failed | FAIL | ${environment} |`);
        console.error(error.message);
        process.exitCode = 1;
      }
    }
    if (screenshots && !process.exitCode) {
      fs.mkdirSync(screenshots, { recursive: true });
      for (const [lang, file] of Object.entries(editions)) {
        await page.goto(new URL(file, base).href);
        const name = deployed ? `lang-${lang}.png` : `local-lang-${lang}.png`;
        await page.screenshot({ path: path.join(screenshots, name), fullPage: true });
      }
      await page.goto(base);
      if (deployed) {
        await page.screenshot({ path: path.join(screenshots, "launch-desktop.png"), fullPage: true });
      }
      await page.setViewportSize({ width: 390, height: 844 });
      const mobile = deployed ? "launch-mobile.png" : "local-mobile.png";
      await page.screenshot({ path: path.join(screenshots, mobile), fullPage: true });
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
