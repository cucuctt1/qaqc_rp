import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.join(process.env.LOCALT_QA_NODE_PACKAGES, "..", "localtour-qa.cjs"));
const { chromium } = require("playwright");
const chunks = [];
for await (const chunk of process.stdin) chunks.push(chunk);
const fixture = JSON.parse(Buffer.concat(chunks).toString("utf8"));
const base = new URL(fixture.host);
assert.equal(base.hostname, "127.0.0.1");
assert.ok(fixture.path.startsWith("/tours/"));

const browser = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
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
    await page.goto(new URL("/login?"+new URLSearchParams({next:fixture.path}),base).href, {waitUntil:"domcontentloaded"});
    await page.locator('form input[name="email"]').first().fill(fixture.email);
    await page.locator('form input[name="password"]').first().fill(fixture.password);
    await page.locator('form[action$="/login"] button[type="submit"]').click();
    await page.locator("#book-tickets .lt-ticket").first().waitFor();
    const checkTotal = async (total) => {
        await page.waitForFunction((amount) => Number(document.querySelector("#book-expected-total")?.value) === amount,total);
        const shown = await page.locator("#book-sum-total").innerText();
        assert.equal(Number(shown.replace(/[^0-9]/g, "")),total);
    };
    await checkTotal(fixture.base);
    const group = page.locator(`[id="book-extra-${fixture.group.id}"]`);
    const person = page.locator(`[id="book-extra-${fixture.person.id}"]`);
    assert.equal(await group.getAttribute("data-per-person"), "0");
    assert.equal(await person.getAttribute("data-per-person"), "1");
    await page.locator(`label[for="book-extra-${fixture.group.id}"]`).click();
    await checkTotal(fixture.base + fixture.group.price);
    await page.locator(`label[for="book-extra-${fixture.person.id}"]`).click();
    await checkTotal(fixture.base + fixture.group.price + 2*fixture.person.price);
    await page.locator(`label[for="book-extra-${fixture.group.id}"]`).click();
    await checkTotal(fixture.base + 2*fixture.person.price);
    console.log("PASS TC05_CHROME_TOTAL_RECALCULATES_PER_GROUP_AND_PER_PERSON");
} finally {
    await browser.close();
}
