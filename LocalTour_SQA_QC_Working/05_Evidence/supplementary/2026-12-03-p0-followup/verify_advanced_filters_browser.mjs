import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.join(process.env.LOCALT_QA_NODE_PACKAGES,"..","localtour-qa.cjs"));
const { chromium } = require("playwright");
const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const fixture = JSON.parse(Buffer.concat(chunks).toString("utf8"));
const base = new URL(fixture.host);
assert.equal(base.hostname, "127.0.0.1");
const browser = await chromium.launch({
    executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless:true,
});

try {
    const page = await browser.newPage({viewport:{width:1366,height:768}});
    page.setDefaultTimeout(9000);
    await page.route("**/*", async (route) => {
        const url = new URL(route.request().url());
        if (url.origin === base.origin || url.hostname === "cdn.jsdelivr.net" || url.protocol === "data:") {
            await route.continue();
        } else {
            await route.abort();
        }
    });
    const ids = async (expected) => page.waitForFunction((keys) => {
        const got = [...document.querySelectorAll("article.lt-tour-card .js-tour-social")]
            .map((card)=>card.getAttribute("data-tour-id")).sort();
        return got.join(",") === keys.join(",");
    }, [...expected].sort());
    const visit = (route) => page.goto(new URL(route,base).href,{waitUntil:"domcontentloaded"});
    await visit("/tours?"+new URLSearchParams({q:fixture.tag}));
    await ids(fixture.ids);
    const open = page.locator("#filter-more-toggle");
    const apply = page.locator('#filter-panel button[type="submit"]');
    const min = page.locator("#filter-price-min");
    const max = page.locator("#filter-price-max");
    await open.click();
    await min.fill("500001");
    await max.fill("500000");
    await apply.click();
    await page.locator("#filter-panel-error").waitFor();
    assert.ok((await page.locator("#filter-panel-error").innerText()).includes("không được lớn hơn"));
    assert.equal(new URL(page.url()).searchParams.has("price_min"),false);
    await ids(fixture.ids);
    console.log("PASS TC30_BROWSER_INVALID_RANGE_PRESERVES_RESULTS");

    await min.fill("500000");
    await max.fill("500000");
    await page.locator("label").filter({has:page.locator('input[name="duration"][value="short"]')}).click();
    await page.locator("#filter-language").selectOption("en");
    await page.locator('label[for="filter-hotel-pickup"]').click();
    await apply.click();
    await page.locator("#filter-date").fill(fixture.date);
    await page.waitForURL((url) => url.searchParams.get("date") === fixture.date);
    const applied = new URL(page.url());
    for (const [key,value] of Object.entries({
        date:fixture.date,price_min:"500000",price_max:"500000",duration:"short",language:"en",hotel_pickup:"1",
    })) assert.equal(applied.searchParams.get(key), value, key);
    await ids([fixture.match]);
    console.log("PASS TC30_BROWSER_APPLIES_ALL_FILTERS_AND_WRITES_URL");

    await page.reload({waitUntil:"domcontentloaded"});
    await ids([fixture.match]);
    assert.equal(page.url(),applied.href);
    await visit("/tro-giup");
    await page.goBack({waitUntil:"domcontentloaded"});
    await ids([fixture.match]);
    assert.equal(page.url(),applied.href);
    console.log("PASS TC30_BROWSER_RELOAD_AND_BACK_RESTORE_RESULTS");

    await open.click();
    await page.locator("#filter-panel-reset").click();
    await page.locator("#filter-date-clear").click();
    await page.waitForURL((url) => [...url.searchParams.keys()].length === 1 && url.searchParams.get("q") === fixture.tag);
    await ids(fixture.ids);
    console.log("PASS TC30_BROWSER_RESET_RESTORES_CATALOG");
} finally {
    await browser.close();
}
