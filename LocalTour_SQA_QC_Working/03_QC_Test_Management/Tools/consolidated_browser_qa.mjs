import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome.js');
const edge = require('selenium-webdriver/edge.js');
const base = 'http://127.0.0.1:8088';
const tour = '/tours/c0000000-0000-4000-8000-000000000001';

function createDriver(browser, mobile = false) {
    const builder = new Builder().forBrowser(browser);
    const options = browser === 'chrome' ? new chrome.Options() : new edge.Options();
    options.addArguments('--headless=new', '--window-size=1366,768', '--disable-application-cache');
    if (mobile) options.setMobileEmulation({ deviceMetrics: { width: 360, height: 800, pixelRatio: 2 } });
    return (browser === 'chrome' ? builder.setChromeOptions(options) : builder.setEdgeOptions(options)).build();
}

async function shown(driver, selector) {
    return driver.wait(async () => {
        const [element] = await driver.findElements(By.css(selector));
        try {
            return element && await element.isDisplayed() ? element : null;
        } catch (error) {
            if (error.name === 'StaleElementReferenceError') return null;
            throw error;
        }
    }, 9000, `Element did not become visible: ${selector}`);
}

test('Chrome desktop: filter reset, comparison, sharing and menu persistence', async (suite) => {
    const driver = await createDriver('chrome');
    try {
        await suite.test('TC-03: sorting and no-match reset update URL and restore the catalog', async () => {
            await driver.get(`${base}/tours`);
            await shown(driver, 'article.lt-tour-card');
            await (await shown(driver, '#sort-price')).findElement(By.css('option[value="price_asc"]')).click();
            await driver.wait(until.urlContains('sort=price_asc'), 6000);
            await (await shown(driver, '#header-search-input')).sendKeys('QA-NO-MATCH-TEST');
            await driver.wait(until.urlContains('q=QA-NO-MATCH-TEST'), 6000);
            await (await shown(driver, '#tour-clear-filters')).click();
            await driver.wait(async () => !new URL(await driver.getCurrentUrl()).searchParams.has('q'), 6000);
            await shown(driver, 'article.lt-tour-card');
        });
        await suite.test('TC-04: choose three cards, prevent a fourth and show one price unit', async () => {
            await driver.get(`${base}/tours`);
            await shown(driver, 'article.lt-tour-card .js-compare-toggle');
            const buttons = await driver.findElements(By.css('article.lt-tour-card .js-compare-toggle'));
            assert.ok(buttons.length >= 4);
            for (const button of buttons.slice(0, 4)) {
                await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", button);
                await button.click();
            }
            assert.equal(await driver.executeScript('return window.LocalTourCompare.list().length'), 3);
            const link = await driver.findElement(By.css('#lt-sidebar .js-compare-link'));
            const linkUrl = await link.getAttribute('href');
            assert.equal(new URL(linkUrl).origin, base);
            await driver.get(linkUrl);
            await shown(driver, '.lt-cmp-table--3');
            assert.ok((await (await shown(driver, '.lt-cmp-head__lead')).getText()).includes('Giá tính theo mỗi khách'));
        });
        await suite.test('TC-30: advanced price filter survives reload and can be cleared', async () => {
            await driver.get(`${base}/tours`);
            await shown(driver, 'article.lt-tour-card');
            await (await shown(driver, '#filter-more-toggle')).click();
            await (await shown(driver, '.js-price-preset[data-max="500000"]')).click();
            await (await shown(driver, '#filter-panel button[type=submit]')).click();
            await driver.wait(until.urlContains('price_max=500000'), 6000);
            await driver.navigate().refresh();
            await shown(driver, 'article.lt-tour-card');
            await driver.executeScript("document.querySelector('#filter-more-toggle').click()");
            assert.ok((await (await shown(driver, '#filter-price-max')).getAttribute('value')).includes('500'));
            await (await shown(driver, '#filter-panel-reset')).click();
            await driver.wait(async () => !new URL(await driver.getCurrentUrl()).searchParams.has('price_max'), 6000);
            await shown(driver, 'article.lt-tour-card');
        });
        await suite.test('TC-33: Web Share and clipboard branches send the correct URL for a guest', async () => {
            await driver.get(`${base}${tour}`);
            const share = await shown(driver, '.js-social-share');
            await driver.executeScript(`
                Object.defineProperty(navigator, 'share', { configurable:true, value: (data) => {
                    window.qaShared = data.url; return Promise.resolve();
                }});
                Object.defineProperty(navigator, 'canShare', { configurable:true, value: () => true });
            `);
            await share.click();
            assert.equal(await driver.executeScript('return window.qaShared'), `${base}${tour}`);
            await driver.executeScript(`
                Object.defineProperty(navigator, 'share', { configurable:true, value: undefined });
                Object.defineProperty(navigator, 'clipboard', { configurable:true, value: { writeText: (url) => {
                    window.qaCopied = url; return Promise.resolve();
                }}});
            `);
            await share.click();
            assert.equal(await driver.executeScript('return window.qaCopied'), `${base}${tour}`);
        });
        await suite.test('TC-39: desktop sidebar choice persists after page reload', async () => {
            await driver.get(`${base}/tours`);
            const hidden = () => driver.executeScript("return document.body.classList.contains('lt-sidebar-hidden')");
            const original = await hidden();
            await (await shown(driver, '.js-menu-desktop')).click();
            await driver.wait(async () => (await hidden()) !== original, 6000);
            await driver.navigate().refresh();
            await shown(driver, 'article.lt-tour-card');
            assert.equal(await hidden(), !original);
            await (await shown(driver, '.js-menu-desktop')).click();
            await driver.wait(async () => (await hidden()) === original, 6000);
        });
    } finally {
        await driver.quit();
    }
});

for (const [browser, mobile] of [['chrome', true], ['MicrosoftEdge', false]]) {
    test(`TC-41/49: ${browser} ${mobile ? '360px' : 'desktop'} guest smoke`, async (suite) => {
        const driver = await createDriver(browser, mobile);
        try {
            for (const [route, selector] of [['/tours', 'article.lt-tour-card'], [tour, '.lt-detail-head__title'], ['/login', '#login-email']]) {
                await suite.test(route, async () => {
                    await driver.get(`${base}${route}`);
                    await shown(driver, selector);
                    const viewport = await driver.executeScript('return [innerWidth, document.documentElement.scrollWidth]');
                    if (mobile) assert.equal(viewport[0], 360);
                    assert.ok(viewport[1] <= viewport[0] + 1, `Horizontal overflow: ${viewport.join('/')}`);
                });
            }
            if (mobile) {
                await suite.test('TC-39: mobile menu opens and closes', async () => {
                    await driver.get(`${base}/tours`);
                    const menu = await shown(driver, '.js-menu-toggle');
                    await menu.click();
                    await shown(driver, '#lt-sidebar.show');
                    await menu.click();
                    await driver.wait(async () => (await driver.findElements(By.css('#lt-sidebar.show'))).length === 0, 6000);
                });
            }
        } finally {
            await driver.quit();
        }
    });
}

test('TC-42: Chrome measures catalog and detail until their main content is visible', async (context) => {
    const timings = { catalog: [], detail: [] };
    for (let iteration = 0; iteration < 3; iteration++) {
        for (const [key, route, selector] of [['catalog', '/tours', 'article.lt-tour-card'], ['detail', tour, '.lt-detail-head__title']]) {
            const driver = await createDriver('chrome');
            try {
                await driver.get(`${base}${route}`);
                await shown(driver, selector);
                const ms = Math.round(await driver.executeScript('return performance.now()'));
                timings[key].push(ms);
            } finally {
                await driver.quit();
            }
        }
    }
    context.diagnostic(JSON.stringify(timings));
    for (const [page, values] of Object.entries(timings)) {
        assert.ok([...values].sort((a, b) => a - b)[1] <= 3000, `${page} median exceeded 3000 ms`);
    }
});
