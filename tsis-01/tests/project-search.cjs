const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const base = process.env.TSIS_BASE_URL || "http://127.0.0.1:3000/";
const locales = {
  "index.html": ["Enter at least two characters.", "No projects match your search."],
  "kk.html": ["Кемінде екі таңба енгізіңіз.", "Іздеу бойынша жоба табылмады."],
  "ru.html": ["Введите не менее двух символов.", "По вашему запросу ничего не найдено."],
};

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.TSIS_CHROMIUM || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 900 } });
    page.setDefaultTimeout(5000);

    for (const [locale, [shortMessage, noMatches]] of Object.entries(locales)) {
      const url = new URL(locale, base).href;
      assert.equal((await page.goto(url)).status(), 200);
      const input = page.getByRole("searchbox");
      const status = page.getByRole("status");
      const cards = page.locator("article:visible");
      const requests = [];
      const record = request => requests.push(request.url());
      page.on("request", record);

      await input.fill("p");
      assert.equal(await status.innerText(), shortMessage);
      assert.equal(await input.getAttribute("aria-invalid"), "true");
      assert.equal(await cards.count(), 3);

      await input.fill("  PyThOn  ");
      assert.equal(await input.getAttribute("aria-invalid"), null);
      assert.equal(await cards.count(), 2);

      await input.fill("no match zzz");
      assert.equal(await status.innerText(), noMatches);
      assert.equal(await cards.count(), 0);

      await input.fill("");
      await input.press("Enter");
      assert.equal(await status.innerText(), "");
      assert.equal(await cards.count(), 3);
      assert.equal(page.url(), url);
      assert.deepEqual(requests, []);
      page.off("request", record);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);

      console.log(`PASS ${locale}: localized validation, filtering, reset and no network requests at 320 px`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
