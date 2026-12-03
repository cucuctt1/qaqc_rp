import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.join(process.env.LOCALT_QA_NODE_PACKAGES, "..", "localtour-qa.cjs"));
const { chromium } = require("playwright");
const base = new URL(process.argv[2]);
assert.equal(base.hostname, "127.0.0.1");
const browser = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
});
console.log("Chrome:", browser.version());
const output = (test) => console.log("PASS", test);
const sid = "#lt-sidebar";
const publicRoutes = ["/tro-giup", "/dieu-khoan"];

async function context(viewport, controls = {}) {
    const instance = await browser.newContext({
        viewport, isMobile: controls.mobile ?? false, hasTouch: controls.mobile ?? false,
    });
    await instance.route("**/*", async (route) => {
        const url = new URL(route.request().url());
        if (url.origin === base.origin || url.hostname === "cdn.jsdelivr.net" || url.protocol === "data:") {
            await route.continue();
        } else {
            await route.abort();
        }
    });
    if (controls.share) {
        await instance.addInitScript((mode) => {
            window.qaShare = [];
            Object.defineProperty(navigator, "share", {
                configurable: true,
                value: mode === "web-share" ? (data) => {
                    window.qaShare.push(["web-share", data.url]);
                    return Promise.resolve();
                } : undefined,
            });
            Object.defineProperty(navigator, "canShare", {configurable:true, value:()=>true});
            Object.defineProperty(navigator, "clipboard", {configurable:true, value:{
                writeText: (url) => {
                    window.qaShare.push(["clipboard", url]);
                    return Promise.resolve();
                },
            }});
        }, controls.share);
    }
    const page = await instance.newPage();
    page.setDefaultTimeout(8000);
    return [instance, page];
}

async function visit(page, url) {
    const res = await page.goto(new URL(url, base).href, {waitUntil:"domcontentloaded", timeout:12000});
    assert.equal(res.status(), 200);
}

try {
    const [desktop, page] = await context({width:1366,height:768});
    for (const url of publicRoutes) {
        await visit(page, url);
        const body = await page.locator("body").innerText();
        for (const token of ["47 phút","83 phút","29 giờ"]) assert.ok(body.includes(token), [url,token]);
        assert.ok(!body.includes("Sắp có"), url);
        assert.equal(new URL(page.url()).pathname, url);
    }
    output("TC39_PUBLIC_PAGES_RENDER_CURRENT_OPERATING_RULES");
    await visit(page, "/tours");
    await page.locator("article.lt-tour-card").first().waitFor();
    const hidden = () => page.evaluate(() => document.body.classList.contains("lt-sidebar-hidden"));
    const current = await hidden();
    await page.locator(".js-menu-desktop").click();
    await page.waitForFunction((old) => document.body.classList.contains("lt-sidebar-hidden") !== old, current);
    await visit(page, "/tro-giup");
    await page.locator(".js-menu-desktop").click();
    await page.locator(sid + ".show").waitFor();
    await page.locator("h1").first().click();
    await page.locator(sid + ".show").waitFor({state:"detached"});
    await visit(page, "/tours");
    assert.equal(await hidden(), !current);
    output("TC39_DESKTOP_PERSISTS_ACROSS_PAGES_AND_DRAWER_CLOSES");
    await desktop.close();

    const [mobile, phone] = await context({width:360,height:800}, {mobile:true});
    await visit(phone, "/tro-giup");
    await phone.locator(".js-menu-toggle").click();
    await phone.locator(sid + ".show").waitFor();
    await phone.locator(sid + " a[href$='/dieu-khoan']").click();
    await phone.waitForURL("**/dieu-khoan");
    assert.equal(await phone.locator(sid + ".show").count(),0);
    await phone.locator(".js-menu-toggle").click();
    await phone.locator(sid + ".show").waitFor();
    await phone.locator(".js-menu-toggle").click();
    await phone.locator(sid + ".show").waitFor({state:"detached"});
    output("TC39_MOBILE_MENU_NAVIGATES_AND_OPENS_CLOSES");
    await mobile.close();

    const [filterContext, catalog] = await context({width:1366,height:768});
    await visit(catalog, "/tours");
    await catalog.locator("article.lt-tour-card").first().waitFor();
    for (const sort of ["price_asc", "price_desc"]) {
        await catalog.locator("#sort-price").selectOption(sort);
        await catalog.waitForURL((url) => url.searchParams.get("sort") === sort);
        await catalog.waitForFunction((ascending) => {
            const prices = [...document.querySelectorAll("article.lt-tour-card .lt-price__amount")]
                .map((element) => Number(element.textContent.replace(/\D/g, "")));
            return new Set(prices).size > 1 && prices.every((p, i) => i === 0 || (ascending ? p >= prices[i-1] : p <= prices[i-1]));
        }, sort === "price_asc");
    }
    output("TC03_CATALOG_SORTS_BOTH_DIRECTIONS");
    const selection = catalog.locator("#filter-destination");
    await catalog.waitForFunction(() => document.querySelector("#filter-destination").options.length > 1);
    const [destination, destinationName] = await selection.evaluate((element) => {
        const option = [...element.options].find((o) => o.value && /\([1-9]\d*\)$/.test(o.text.trim()));
        return option ? [option.value, option.text.replace(/\s*\(\d+\)$/, "").trim()] : [];
    });
    assert.ok(destination, "The fixture needs a destination with at least one listed tour");
    await selection.selectOption(destination);
    await catalog.waitForURL((url) => url.searchParams.get("destination_id") === destination);
    await catalog.waitForFunction((label) => {
        const cards = [...document.querySelectorAll("article.lt-tour-card")];
        return cards.length > 0 && cards.every((card) => card.querySelector(".lt-tour-card__badge")?.textContent.trim() === label.trim());
    }, destinationName);
    output("TC03_CATALOG_FILTERS_BY_DESTINATION_AND_UPDATES_URL");
    const query = "QA-NOMATCH-20261203";
    await catalog.locator("#header-search-input").fill(query);
    await catalog.waitForURL((url) => url.searchParams.get("q") === query);
    await catalog.locator("#tour-empty").waitFor();
    await catalog.locator("#tour-clear-filters").click();
    await catalog.waitForURL((url) => !url.searchParams.has("q") && !url.searchParams.has("destination_id"));
    await catalog.locator("article.lt-tour-card").first().waitFor();
    output("TC03_CATALOG_EMPTY_STATE_AND_CLEAR_FILTERS");
    const title = (await catalog.locator("article.lt-tour-card .lt-tour-card__title").first().innerText()).trim();
    await catalog.locator("#header-search-input").fill(title);
    await catalog.waitForURL((url) => url.searchParams.get("q") === title);
    await catalog.waitForFunction((term) => {
        const titles = [...document.querySelectorAll("article.lt-tour-card .lt-tour-card__title")].map((node) => node.textContent.trim());
        return titles.length > 0 && titles.includes(term) && titles.every((value) => value.includes(term));
    }, title);
    output("TC03_CATALOG_SEARCHES_FOR_KNOWN_TITLE");
    await filterContext.close();

    for (const mode of ["web-share","clipboard"]) {
        const [guest, sharePage] = await context({width:1366,height:768}, {share:mode});
        await visit(sharePage, "/tours");
        const card = sharePage.locator("article.lt-tour-card").first();
        const cardUrl = await card.locator("a[href*='/tours/']").first().getAttribute("href");
        const tour = new URL(cardUrl, base);
        await card.locator(".js-social-share").click();
        await sharePage.waitForFunction(() => window.qaShare.length > 0);
        assert.deepEqual(await sharePage.evaluate(() => window.qaShare), [[mode, tour.href]]);
        output(`TC33_GUEST_CARD_${mode.toUpperCase()}`);
        await visit(sharePage, tour.pathname);
        await sharePage.locator(".js-social-share").first().click();
        await sharePage.waitForFunction(() => window.qaShare.length > 0);
        assert.deepEqual(await sharePage.evaluate(() => window.qaShare), [[mode, tour.href]]);
        output(`TC33_GUEST_DETAIL_${mode.toUpperCase()}`);
        await guest.close();
    }
} finally {
    await browser.close();
}
