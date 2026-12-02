import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
// Resolve selenium-webdriver from user's installed npm path or NODE_PATH
let webdriver;
try {
  webdriver = require('selenium-webdriver');
} catch {
  webdriver = require('C:\\Users\\Minht\\node_modules\\selenium-webdriver');
}
const { Builder, By, until } = webdriver;
const chrome = require('C:\\Users\\Minht\\node_modules\\selenium-webdriver\\chrome.js');

const BASE_URL = (process.env.BASE_URL || 'http://127.0.0.1:8088').replace(/\/$/, '');
const HEADLESS = process.env.HEADLESS !== 'false';
const CAPTURE_SCREENSHOTS = process.env.CAPTURE_SCREENSHOTS === 'true';
const OUT_DIR = process.env.OUT_DIR || path.resolve('selenium-results');

async function run() {
  const options = new chrome.Options();
  if (HEADLESS) options.addArguments('--headless=new');
  options.addArguments('--window-size=1366,768', '--no-sandbox', '--disable-gpu');

  const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
  const results = [];

  async function runCase(id, name, fn) {
    const start = Date.now();
    try {
      await fn();
      results.push({ id, name, status: 'PASS', duration_ms: Date.now() - start });
      console.log(`[PASS] ${id} - ${name} (${Date.now() - start}ms)`);
    } catch (err) {
      results.push({ id, name, status: 'FAIL', error: String(err), duration_ms: Date.now() - start });
      console.error(`[FAIL] ${id} - ${name}: ${err.message}`);
    }
  }

  try {
    await runCase('SEL-01', 'Home page loads without PHP fatal error', async () => {
      await driver.get(`${BASE_URL}/`);
      await driver.wait(until.elementLocated(By.css('body')), 10000);
      const body = await driver.findElement(By.css('body')).getText();
      if (/Fatal error|Parse error|Uncaught/i.test(body)) throw new Error('PHP error detected on Home');
    });

    await runCase('SEL-02', 'Tours catalog page renders', async () => {
      await driver.get(`${BASE_URL}/tours`);
      await driver.wait(until.elementLocated(By.css('body')), 10000);
      const title = await driver.getTitle();
      if (!title) throw new Error('Empty page title on /tours');
    });

    await runCase('SEL-03', 'Login page renders email/password form', async () => {
      await driver.get(`${BASE_URL}/login`);
      await driver.wait(until.elementLocated(By.css('form')), 10000);
      const inputs = await driver.findElements(By.css('input[type="password"]'));
      if (inputs.length === 0) throw new Error('Password input not found on /login');
    });

    await runCase('SEL-04', 'Unauthenticated /admin redirects to login', async () => {
      await driver.get(`${BASE_URL}/admin`);
      await driver.wait(until.elementLocated(By.css('body')), 10000);
      const url = await driver.getCurrentUrl();
      if (!url.includes('/login')) throw new Error(`Expected redirect to /login, got ${url}`);
    });

    if (CAPTURE_SCREENSHOTS) {
      fs.mkdirSync(OUT_DIR, { recursive: true });
      const b64 = await driver.takeScreenshot();
      fs.writeFileSync(path.join(OUT_DIR, 'final_state.png'), Buffer.from(b64, 'base64'));
    }
  } finally {
    await driver.quit();
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'selenium-results.json'), JSON.stringify({ base_url: BASE_URL, results }, null, 2));
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\nSummary: ${results.length - failed} passed, ${failed} failed.`);
  process.exit(failed > 0 ? 1 : 0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
