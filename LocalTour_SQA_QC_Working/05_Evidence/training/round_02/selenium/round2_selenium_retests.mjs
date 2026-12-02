import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome.js');

const BASE = (process.env.BASE_URL || 'http://127.0.0.1:8088').replace(/\/$/, '');
const SHOTS = process.env.SHOTS_DIR || 'd:/dan/qaqc/rp/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/screenshots';
const OUT = process.env.OUT_DIR || 'd:/dan/qaqc/rp/LocalTour_SQA_QC_Working/05_Evidence/training/round_02/selenium';
const ADMIN_PASS = process.env.LOCALTOUR_QA_ADMIN_PASSWORD || 'LocalTourQa2026!Admin';
const TOUR_1 = 'c0000000-0000-4000-8000-000000000001';

fs.mkdirSync(SHOTS, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

async function saveShot(driver, name) {
  const b64 = await driver.takeScreenshot();
  const full = path.join(SHOTS, name);
  fs.writeFileSync(full, Buffer.from(b64, 'base64'));
  return full;
}

async function shown(driver, sel, timeout = 9000) {
  return driver.wait(async () => {
    const els = await driver.findElements(By.css(sel));
    for (const el of els) {
      try { if (await el.isDisplayed()) return el; } catch {}
    }
    return null;
  }, timeout, `Not visible: ${sel}`);
}

async function run() {
  const opts = new chrome.Options();
  opts.addArguments('--headless=new', '--window-size=1366,900', '--no-sandbox', '--disable-gpu');
  const driver = await new Builder().forBrowser('chrome').setChromeOptions(opts).build();
  const report = [];

  try {
    // 1. TRN-DEF-003: Compare limit capped at 2 instead of 3
    {
      await driver.get(`${BASE}/tours`);
      await shown(driver, 'article.lt-tour-card .js-compare-toggle');
      const btns = await driver.findElements(By.css('article.lt-tour-card .js-compare-toggle'));
      for (const b of btns.slice(0, 3)) {
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", b);
        await b.click();
      }
      await driver.sleep(400);
      const count = await driver.executeScript('return window.LocalTourCompare.list().length');
      const shot = await saveShot(driver, 'R2_TRN-DEF-003_compare_3_of_3.png');
      report.push({
        id: 'SEL-DEF-003', defect: 'TRN-DEF-003',
        expected: '3 tours in compare list',
        actual: `${count} tours in compare list after clicking 3 compare buttons`,
        status: count === 3 ? 'PASS' : 'FAIL',
        screenshot: shot
      });
    }

    // 2. TRN-DEF-007: Filter badge count omits hotelPickup + date formatted MM/DD/YYYY
    {
      await driver.get(`${BASE}/tours?date=2026-12-25&hotel_pickup=1`);
      await shown(driver, 'article.lt-tour-card, .lt-empty');
      await driver.sleep(400);
      const bodyText = await driver.findElement(By.css('body')).getText();
      const badgeEl = await driver.findElements(By.css('#filter-more-count'));
      const badgeText = badgeEl.length ? await badgeEl[0].getText() : '';
      const hasWrongDate = bodyText.includes('12/25/2026');
      const hasRightDate = bodyText.includes('25/12/2026');
      const badgeCountOnly = badgeText.trim().split(/\s+/)[0];
      const shot = await saveShot(driver, 'R2_TRN-DEF-007_tour_list_date_and_badge.png');
      report.push({
        id: 'SEL-DEF-007', defect: 'TRN-DEF-007',
        expected: 'Date formatted 25/12/2026 and filter badge count = 1 for hotel_pickup=1',
        actual: `has 12/25/2026=${hasWrongDate}, has 25/12/2026=${hasRightDate}, badgeCount='${badgeCountOnly}'`,
        status: (!hasWrongDate && hasRightDate && badgeCountOnly === '1') ? 'PASS' : 'FAIL',
        screenshot: shot
      });
    }

    // 3. TRN-DEF-010: Zero-like tour displays "· 0"
    {
      await driver.get(`${BASE}/tours`);
      await shown(driver, 'article.lt-tour-card .js-social-like');
      await driver.sleep(600);
      const likeTexts = await driver.executeScript(`
        return Array.from(document.querySelectorAll('.js-social-like')).map(el => el.innerText.replace(/\\s+/g, ' ').trim());
      `);
      const zeroLikeBtns = likeTexts.filter(t => /0$/.test(t));
      const shot = await saveShot(driver, 'R2_TRN-DEF-010_social_zero_like_hidden.png');
      report.push({
        id: 'SEL-DEF-010', defect: 'TRN-DEF-010',
        expected: 'Zero-like tours hide numeric 0 count',
        actual: `${zeroLikeBtns.length} like buttons display trailing 0 (sample: ${zeroLikeBtns.slice(0,3).join(' | ')})`,
        status: zeroLikeBtns.length === 0 ? 'PASS' : 'FAIL',
        screenshot: shot
      });
    }

    // 4. TRN-DEF-002: Tour detail guest counter disables + one seat early
    {
      await driver.get(`${BASE}/tours/${TOUR_1}`);
      await shown(driver, '.lt-detail-head__title');
      await driver.sleep(500);
      const capCheck = await driver.executeScript(`
        const sel = document.querySelector('#book-schedule, select[name="schedule_id"]');
        if (!sel) return { error: 'no schedule select' };
        let chosen = null;
        for (const opt of sel.options) {
          const m = opt.textContent.match(/Còn\\s+(\\d+)\\s+chỗ/);
          if (m && Number(m[1]) >= 2 && Number(m[1]) <= 12) {
            sel.value = opt.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            chosen = { value: opt.value, text: opt.textContent.trim(), remaining: Number(m[1]) };
            break;
          }
        }
        return { chosen };
      `);
      await driver.sleep(500);
      if (capCheck.chosen) {
        const rem = capCheck.chosen.remaining;
        // Click + button rem times
        const incBtn = await driver.findElement(By.css('.js-ticket-inc'));
        for (let i = 0; i < rem; i++) {
          const disabled = await incBtn.getAttribute('disabled');
          if (disabled) break;
          await incBtn.click();
          await driver.sleep(80);
        }
        const finalQty = await driver.executeScript(`
          return Array.from(document.querySelectorAll('.js-ticket-qty')).reduce((s, el) => s + Number(el.value || 0), 0);
        `);
        const isDisabled = await incBtn.getAttribute('disabled');
        await driver.executeScript("arguments[0].scrollIntoView({block:'center'})", incBtn);
        const shot = await saveShot(driver, 'R2_TRN-DEF-002_tour_detail_guest_cap.png');
        report.push({
          id: 'SEL-DEF-002', defect: 'TRN-DEF-002',
          expected: `Can select up to remaining=${rem} guests`,
          actual: `Stopped at finalQty=${finalQty} (inc disabled=${Boolean(isDisabled)}) for remaining=${rem}`,
          status: finalQty === rem ? 'PASS' : 'FAIL',
          screenshot: shot
        });
      }
    }

    // 5. TRN-DEF-001: Register customer, open booking page for Tour 1 with 2 adults + per-person extra
    {
      const email = `qa-sel-${Date.now()}@localtour.test`;
      await driver.get(`${BASE}/register`);
      await shown(driver, 'form input[name="email"]');
      await driver.findElement(By.css('input[name="name"]')).sendKeys('QA Selenium Customer');
      await driver.findElement(By.css('input[name="email"]')).sendKeys(email);
      await driver.findElement(By.css('input[name="phone"]')).sendKeys('0900000111');
      await driver.findElement(By.css('input[name="password"]')).sendKeys('QaPass2026!');
      await driver.findElement(By.css('input[name="password_confirm"]')).sendKeys('QaPass2026!');
      await driver.findElement(By.css('main form button[type="submit"]')).click();
      await driver.wait(until.urlContains('/tours'), 8000);

      // Fetch first bookable schedule of Tour 1
      const apiData = await driver.executeAsyncScript(`
        const cb = arguments[arguments.length - 1];
        fetch('${BASE}/api/tours/${TOUR_1}').then(r => r.json()).then(cb).catch(e => cb({error: String(e)}));
      `);
      const sched = apiData.data.schedules.find(s => Number(s.remaining) >= 3) || apiData.data.schedules[0];
      const adultTicket = apiData.data.tickets.find(t => t.schedule_id === sched.schedule_id && t.name === 'adult');
      await driver.get(`${BASE}/tours/${TOUR_1}/book?schedule_id=${sched.schedule_id}&tickets[${adultTicket.ticket_type_id}]=2`);
      await shown(driver, 'input[name="extras[]"], form');
      await driver.sleep(500);
      // Check per-person extra checkbox
      const extraInfo = await driver.executeScript(`
        const boxes = Array.from(document.querySelectorAll('input[name="extras[]"]'));
        const perPerson = boxes.find(b => b.getAttribute('data-per-person') === '1') || boxes.find(b => (b.getAttribute('data-name')||'').includes('chè')) || boxes[boxes.length - 1];
        if (!perPerson) return { error: 'no extra checkbox' };
        perPerson.scrollIntoView({block:'center'});
        perPerson.click();
        return {
          name: perPerson.getAttribute('data-name'),
          price: Number(perPerson.getAttribute('data-price')),
          perPersonAttr: perPerson.getAttribute('data-per-person')
        };
      `);
      await driver.sleep(400);
      const summaryText = await driver.executeScript(`
        const totalEl = document.querySelector('#book-total, [data-booking-total], .lt-summary-total');
        const bodyText = document.body.innerText.replace(/\\s+/g, ' ').trim();
        return totalEl ? totalEl.innerText.trim() + ' | ' + bodyText : bodyText;
      `);
      const expectedTotal = 2 * Number(adultTicket.price_vnd) + 2 * Number(extraInfo.price || 0);
      const wrongTotal = 2 * Number(adultTicket.price_vnd) + 1 * Number(extraInfo.price || 0);
      const fmt = n => n.toLocaleString('vi-VN').replace(/,/g, '.');
      const shot = await saveShot(driver, 'R2_TRN-DEF-001_booking_per_person_addon.png');
      const hasExpected = summaryText.includes(fmt(expectedTotal));
      const hasWrong = summaryText.includes(fmt(wrongTotal));
      report.push({
        id: 'SEL-DEF-001', defect: 'TRN-DEF-001',
        expected: `Per-person extra '${extraInfo.name}' (data-per-person=${extraInfo.perPersonAttr}) x 2 guests -> total ${fmt(expectedTotal)}đ`,
        actual: hasExpected ? `Total matches ${fmt(expectedTotal)}đ (2x per-person extra applied)` : (hasWrong ? `WRONG ${fmt(wrongTotal)}đ (1x)` : summaryText.slice(0, 200)),
        status: hasExpected ? 'PASS' : 'FAIL',
        screenshot: shot
      });
    }

    // 6. TRN-DEF-005: Admin Dashboard monthly label ("Tháng -1/2026" instead of "Tháng 11/2026")
    {
      // Logout first or visit /admin/login in fresh session
      await driver.manage().deleteAllCookies();
      await driver.get(`${BASE}/admin/login`);
      await shown(driver, 'input[name="email"]');
      await driver.findElement(By.css('input[name="email"]')).sendKeys('admin@localtour.test');
      await driver.findElement(By.css('input[name="password"]')).sendKeys(ADMIN_PASS);
      await driver.findElement(By.css('main form button[type="submit"]')).click();
      await driver.wait(until.urlContains('/admin'), 8000);

      await driver.get(`${BASE}/admin?period=month`);
      await shown(driver, 'main, table');
      await driver.sleep(400);
      const text = await driver.findElement(By.css('body')).getText();
      const badMonthMatch = text.match(/Tháng\s+-\d\/\d{4}/g) || [];
      await driver.executeScript("const t = document.querySelector('table'); if (t) t.scrollIntoView({block:'center'});");
      const shot = await saveShot(driver, 'R2_TRN-DEF-005_admin_stats_month_label.png');
      report.push({
        id: 'SEL-DEF-005', defect: 'TRN-DEF-005',
        expected: 'Valid monthly labels like "Tháng 11/2026" or "Tháng 12/2026"',
        actual: badMonthMatch.length ? `Malformed month labels found: ${badMonthMatch.join(', ')}` : 'No malformed month label found',
        status: badMonthMatch.length === 0 ? 'PASS' : 'FAIL',
        screenshot: shot
      });
    }

  } finally {
    await driver.quit();
  }

  fs.writeFileSync(path.join(OUT, 'round2_selenium_retests.json'), JSON.stringify({ base_url: BASE, captured_at: new Date().toISOString(), results: report }, null, 2));
  for (const r of report) {
    console.log(`[${r.status}] ${r.id} (${r.defect}): ${r.actual} -> ${path.basename(r.screenshot)}`);
  }
}

run().catch(e => { console.error(e); process.exit(1); });
