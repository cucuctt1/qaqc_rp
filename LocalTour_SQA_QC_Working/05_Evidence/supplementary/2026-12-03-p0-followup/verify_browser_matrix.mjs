import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(path.join(process.env.LOCALT_QA_NODE_PACKAGES, "..", "localtour-qa.cjs"));
const { chromium } = require("playwright");
const base = new URL(process.argv[2]);
assert.equal(base.hostname, "127.0.0.1");
const tour = "/tours/c0000000-0000-4000-8000-000000000001";
const tourId = tour.split("/").at(-1);
const layouts = [];
const failures = [];

async function checkPage(page, label, selector, width) {
    await page.locator(selector).first().waitFor({state:"visible"});
    const initial = await page.evaluate(() => ({
        width:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),
        ms:Math.round(performance.now()),
    }));
    await page.waitForFunction(() => window.localtourQaFirstPaint !== undefined);
    const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const viewport = window.innerWidth;
        const root = document.documentElement.scrollWidth;
        const body = document.body.scrollWidth;
        const bootstrap = Array.from(document.styleSheets).some(sheet => sheet.href?.includes("bootstrap.min.css"));
        const offenders = [];
        if (Math.max(root, body) > viewport+1) {
            const candidates = Array.from(document.querySelectorAll("main *")).flatMap(element => {
                const bounds = element.getBoundingClientRect();
                const clipped = Array.from((function* () {
                    for (let parent=element.parentElement; parent && parent!==document.body; parent=parent.parentElement) yield parent;
                })()).some(parent => ["auto","scroll","hidden","clip"].includes(getComputedStyle(parent).overflowX));
                return bounds.right > viewport+1 && bounds.width > 0 && !clipped
                    ? [{tag:element.tagName, classes:typeof element.className==="string"?element.className:"", right:Math.round(bounds.right)}]
                    : [];
            });
            offenders.push(...candidates.sort((left,right) => right.right-left.right).slice(0,4));
        }
        return {viewport,firstPaint:window.localtourQaFirstPaint,root,body,bootstrap,offenders};
    });
    layouts.push({case:label, url:new URL(page.url()).pathname, ...layout,
        initialWidth:initial.width, initialMs:initial.ms,
        pass: layout.bootstrap && layout.viewport === width &&
            Math.max(layout.firstPaint.width,layout.root,layout.body) <= width+1});
}

async function go(page, route) {
    const response = await page.goto(new URL(route, base).href, {waitUntil:"load"});
    assert.equal(response.status(), 200, route);
    assert.equal(new URL(page.url()).pathname, route);
}

async function login(page, area, next, check) {
    const route = area ? `/${area}/login` : "/login";
    await go(page, route);
    await check("Login", 'input[name="email"]');
    const form = page.locator(`form[action$="${route}"]`);
    await form.locator('input[name="email"]').fill(`qa-ui-${area || "customer"}@example.invalid`);
    await form.locator('input[name="password"]').fill(process.env.LOCALT_QA_LOGIN);
    await Promise.all([
        page.waitForURL(url => url.pathname === next),
        form.locator('button[type="submit"]').click(),
    ]);
}

const scenarios = [
    ["Khach", async (page, check) => {
        await go(page, "/tours");
        await check("Danh muc", "article.lt-tour-card");
        await page.locator(`article.lt-tour-card a[href$="${tour}"]`).first().click();
        await check("Chi tiet cong khai", ".lt-detail-head__title");
        await login(page, "", "/tours", check);
        await go(page, tour);
        await check("Chi tiet sau dang nhap", "#booking-form");
        const schedule = page.locator("#booking-schedule");
        const value = await schedule.locator('option[value]:not([value=""])').first().getAttribute("value");
        await schedule.selectOption(value);
        await Promise.all([
            page.waitForURL(url => url.pathname === tour+"/book"),
            page.locator('#booking-form button[type="submit"]').click(),
        ]);
        await check("Form dat tour", "#book-form");
        await page.locator('#book-form input:not([type=hidden]):not([type=radio]):not([type=checkbox])').first().click();
        await go(page, "/bookings");
        await check("Don cua khach", "main h1");
        await page.locator('main a[href$="/bookings/LT984111"]').first().click();
        await check("Chi tiet don cua khach", "main h1");
    }],
    ["Admin", async (page, check) => {
        await login(page, "admin", "/admin", check);
        await check("Tong quan", "main h1");
        await go(page, "/admin/bookings");
        await check("Danh sach don", "#admin-title");
        const search = page.locator('form[action$="/admin/bookings"][role="search"]');
        await search.locator('[name="q"]').fill("LT984111");
        await Promise.all([
            page.waitForURL(url => url.searchParams.get("q") === "LT984111"),
            search.locator("button").click(),
        ]);
        await check("Ket qua tim don", "table tbody tr");
        await page.locator('table tbody a[href*="/admin/bookings/"]').first().click();
        await check("Chi tiet don", "#admin-title");
    }],
    ["Don vi", async (page, check) => {
        await login(page, "host", "/host", check);
        await check("Tong quan", "main h1");
        await go(page, "/host/tours");
        await check("Tour cua don vi", "#admin-title");
        await page.locator(`table a[href$="/host/tours/${tourId}"]`).first().click();
        await check("Chi tiet tour", "#admin-title");
        await go(page, "/host/tours");
        await page.locator('main a[href$="/host/tours/new"]').first().click();
        await check("Form tao tour", 'form[action$="/host/tours/new"]');
        await page.locator('form[action$="/host/tours/new"] input[name="title"]').fill("QA browser matrix");
    }],
];

for (const [label, executablePath] of [
    ["Chrome","C:/Program Files/Google/Chrome/Application/chrome.exe"],
    ["Edge","C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"],
]) {
    const browser = await chromium.launch({executablePath,headless:true});
    console.log("BROWSER",label,browser.version());
    try {
        for (const width of [1366,360]) {
            for (const [role, run] of scenarios) {
                const key = `${label} ${width} ${role}`;
                const context = await browser.newContext({viewport:{width,height:width===360?800:768}});
                await context.addInitScript(() => {
                    const observer = new PerformanceObserver(list => {
                        const paint = list.getEntries().find(entry => entry.name === "first-contentful-paint");
                        if (!paint || !document.body) return;
                        window.localtourQaFirstPaint = {
                            width:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),
                            ms:Math.round(paint.startTime),
                            sampledMs:Math.round(performance.now()),
                        };
                        observer.disconnect();
                    });
                    observer.observe({type:"paint",buffered:true});
                });
                await context.route("**/*", (route) => {
                    const target = new URL(route.request().url());
                    return target.origin===base.origin || target.hostname==="cdn.jsdelivr.net" || target.protocol==="data:"
                        ? route.continue() : route.abort();
                });
                try {
                    const page = await context.newPage();
                    page.setDefaultTimeout(4500);
                    await run(page,(step, selector) => checkPage(page,`${key} ${step}`,selector,width));
                    console.log("FLOW_PASS",key);
                } catch (error) {
                    failures.push(key);
                    console.log("FLOW_FAIL",key, String(error).split("\n").slice(0,5).join(" "));
                } finally {
                    await context.close();
                }
            }
        }
    } finally {
        await browser.close();
    }
}
for (const row of layouts) console.log("LAYOUT", JSON.stringify(row));
console.log("SUMMARY", JSON.stringify({flowsPassed:12-failures.length, flowFailures:failures,
    layoutChecks:layouts.length, layoutFailures:layouts.filter(row=>!row.pass).length,
    initialOverflow:layouts.filter(row=>row.initialWidth>row.viewport+1).length,
    firstPaintOverflow:layouts.filter(row=>row.firstPaint.width>row.viewport+1).length}));
if (failures.length || layouts.some(row=>!row.pass)) process.exitCode=1;
