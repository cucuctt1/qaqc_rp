// Instructor-only headless Selenium verification for SEED-013..SEED-022.
// Respects screenshot STOP rule: CAPTURE_SCREENSHOTS defaults to false.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let webdriver;
try { webdriver = require('selenium-webdriver'); }
catch { webdriver = require('C:\\Users\\Minht\\node_modules\\selenium-webdriver'); }
const { Builder, By, until } = webdriver;
const chrome = require('C:\\Users\\Minht\\node_modules\\selenium-webdriver\\chrome.js');

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:8088').replace(/\/$/, '');
const options = new chrome.Options();
options.addArguments('--headless=new', '--window-size=1366,768', '--no-sandbox');

const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
try {
  // SEED-015: Equal price bounds URL restoration
  await driver.get(`${BASE_URL}/tours?price_min=500000&price_max=500000`);
  await driver.wait(until.elementLocated(By.id('filter-price-min')), 10000);
  const minVal = await driver.findElement(By.id('filter-price-min')).getAttribute('value');
  console.log('SEED-015 minVal:', minVal, minVal ? 'CLEAN_PASS' : 'LEGACY_FAIL');

  // SEED-013: 3-tour compare toggle
  await driver.get(`${BASE_URL}/tours`);
  await driver.wait(until.elementLocated(By.css('.js-compare-toggle')), 10000);
  const btns = await driver.findElements(By.css('.js-compare-toggle'));
  for (let i = 0; i < Math.min(3, btns.length); i++) { await btns[i].click(); }
  const active = await driver.findElements(By.css('.js-compare-toggle.is-active'));
  console.log('SEED-013 activeCompare:', active.length, active.length === 3 ? 'CLEAN_PASS' : 'LEGACY_FAIL');
} finally {
  await driver.quit();
}
