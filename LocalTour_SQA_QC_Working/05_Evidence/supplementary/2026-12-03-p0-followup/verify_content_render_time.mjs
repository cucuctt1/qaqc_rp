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

try {
    console.log("Chrome:", browser.version());
    const publicRoutes = [
        ["catalog","/tours","article.lt-tour-card"],
        ["detail","/tours/c0000000-0000-4000-8000-000000000001",".lt-detail-head__title"],
    ];
    const samples = {catalog:[],detail:[]};
    for (let i = 0; i < 3; i++) {
        for (const [kind, url, selector] of publicRoutes) {
            const context = await browser.newContext({viewport:{width:1366,height:768}});
            try {
                // Routing disables the browser HTTP cache; use a fresh context for each navigation.
                await context.route("**/*", async (route) => {
                    const target = new URL(route.request().url());
                    if (target.origin === base.origin || target.hostname === "cdn.jsdelivr.net" || target.protocol === "data:") {
                        await route.continue();
                    } else {
                        await route.abort();
                    }
                });
                const page = await context.newPage();
                const response = await page.goto(new URL(url,base).href,{waitUntil:"commit",timeout:10000});
                assert.equal(response.status(),200);
                await page.locator(selector).first().waitFor({state:"visible",timeout:10000});
                samples[kind].push(await page.evaluate(()=>Math.round(performance.now())));
            } finally {
                await context.close();
            }
        }
    }
    console.log("TC42_RENDER_MS", JSON.stringify(samples));
    for (const [kind, times] of Object.entries(samples)) {
        assert.ok(times.every((ms)=>ms<=3000), `${kind}: ${times.join(", ")} ms`);
    }
    console.log("PASS TC42_ALL_SIX_RENDER_SAMPLES_WITHIN_3000_MS");
} finally {
    await browser.close();
}
