// S6-05 Máy 2: kiểm thử web B10–B16 (Apache cổng 80 + PHP 8.4.0 built-in server 127.0.0.1:8088)
// usage: node verify_s605_m2_web.mjs <admin_pw_file> <out_dir>
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const require = createRequire('C:/Users/Minht/package.json');
const { Builder, By, until } = require('selenium-webdriver');
const edge = require('selenium-webdriver/edge');

const EDGE_BIN = 'C:/Program Files (x86)/Microsoft/EdgeCore/158.0.4370.45/msedge.exe';
const EDGE_DRIVER = 'C:/Users/Minht/.cache/selenium/msedgedriver/win64/158.0.4370.45/msedgedriver.exe';

const [pwFile, outDir] = process.argv.slice(2);
const adminPw = fs.readFileSync(pwFile, 'utf8').trim();
const shots = path.join(outDir, 'shots');
fs.mkdirSync(shots, { recursive: true });

const log = [];
const say = (s) => { log.push(s); console.log(s); };
const stamp = () => new Date().toTimeString().slice(0, 8);

async function makeDriver() {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 's605-m2-edge-'));
    const opts = new edge.Options();
    opts.setEdgeChromiumBinaryPath(EDGE_BIN);
    opts.addArguments('--headless=new', '--disable-gpu', '--no-sandbox', '--window-size=1366,900', '--force-device-scale-factor=1', '--user-data-dir=' + tmpDir);
    const service = new edge.ServiceBuilder(EDGE_DRIVER);
    const driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(opts).setEdgeService(service).build();
    return { driver, tmpDir };
}

async function saveShot(driver, name) {
    const b64 = await driver.takeScreenshot();
    fs.writeFileSync(path.join(shots, name), Buffer.from(b64, 'base64'));
}

async function bodyText(driver) {
    return (await driver.executeScript('return document.body ? document.body.innerText : ""')).replace(/\s+/g, ' ');
}

const base = 'http://127.0.0.1:8088';

// --- B10 & B11: Apache port 80 ---
const apacheRes = await fetch('http://localhost/LocalTour_Project/src/public/').catch((e) => ({ status: 0, err: e.message }));
const envRes = await fetch('http://localhost/LocalTour_Project/src/.env').catch((e) => ({ status: 0, err: e.message }));
const srcRes = await fetch('http://localhost/LocalTour_Project/src/').catch((e) => ({ status: 0, err: e.message }));
say(`Apache HTTP checks (${stamp()}): /src/public/ -> ${apacheRes.status}, /src/.env -> ${envRes.status}, /src/ -> ${srcRes.status}`);

const adminCtx = await makeDriver();
const custCtx = await makeDriver();
const admin = adminCtx.driver;
const cust = custCtx.driver;

try {
    const caps = await admin.getCapabilities();
    say(`Microsoft Edge ${caps.getBrowserVersion()} (EdgeCore headless) (${stamp()})`);

    // B10: Apache tours
    await admin.get('http://localhost/LocalTour_Project/src/public/');
    await new Promise((r) => setTimeout(r, 1200));
    const b10Text = await bodyText(admin);
    const b10Links = await admin.executeScript('return document.querySelectorAll("a[href*=\\"/tours/\\"]").length');
    say(`B10 Apache /src/public/ -> status=${apacheRes.status}, has "Bảng tin du lịch": ${b10Text.includes('Bảng tin du lịch')}, has "29 tour": ${b10Text.includes('29 tour')}, tourLinks=${b10Links}`);
    await saveShot(admin, 'B10_apache_tours.png');

    // B11: Apache .env 403
    await admin.get('http://localhost/LocalTour_Project/src/.env');
    await new Promise((r) => setTimeout(r, 600));
    const b11Text = await bodyText(admin);
    say(`B11 Apache /src/.env -> status=${envRes.status}, /src/ -> status=${srcRes.status}, has 403/Forbidden: ${/403|Forbidden/i.test(b11Text)}, leaks DB_: ${b11Text.includes('DB_DATABASE')}`);
    await saveShot(admin, 'B11_env_403.png');

    // B12: Built-in server 127.0.0.1:8088
    await admin.get(`${base}/`);
    await new Promise((r) => setTimeout(r, 1000));
    const b12Text = await bodyText(admin);
    say(`B12 Built-in ${base}/ -> has "Bảng tin du lịch": ${b12Text.includes('Bảng tin du lịch')}, has "29 tour": ${b12Text.includes('29 tour')}`);
    await saveShot(admin, 'B12_builtin_tours.png');

    // B13: Tour detail
    const tourPath = '/tours/c0000000-0000-4000-8000-000000000001';
    await admin.get(`${base}${tourPath}`);
    await new Promise((r) => setTimeout(r, 1000));
    const b13Title = await admin.getTitle();
    const b13Text = await bodyText(admin);
    say(`B13 Tour detail -> title="${b13Title}", has "Hà Nội qua những món ăn phố cổ": ${b13Text.includes('Hà Nội qua những món ăn phố cổ')}`);
    await saveShot(admin, 'B13_tour_detail.png');

    // B14: Admin login wrong then right
    await admin.get(`${base}/admin/login`);
    await admin.wait(until.elementLocated(By.css('input[name="email"]')), 10000);
    await admin.findElement(By.css('input[name="email"]')).sendKeys('admin@localtour.test');
    await admin.findElement(By.css('input[name="password"]')).sendKeys('sai-mat-khau-123');
    await admin.findElement(By.css('form[action$="/admin/login"] button[type="submit"]')).click();
    await new Promise((r) => setTimeout(r, 1000));
    const wrongText = await bodyText(admin);
    say(`B14 sai mật khẩu -> "Email hoặc mật khẩu không đúng.": ${wrongText.includes('Email hoặc mật khẩu không đúng.')} (${stamp()})`);
    await saveShot(admin, 'B14_admin_wrong_password.png');

    const pwInput = await admin.findElement(By.css('input[name="password"]'));
    await pwInput.clear();
    await pwInput.sendKeys(adminPw);
    await admin.findElement(By.css('form[action$="/admin/login"] button[type="submit"]')).click();
    await admin.wait(async () => !(await admin.getCurrentUrl()).endsWith('/admin/login'), 15000);
    await new Promise((r) => setTimeout(r, 1000));
    const dashText = await bodyText(admin);
    say(`B14 đúng mật khẩu -> URL=${new URL(await admin.getCurrentUrl()).pathname}, có "Tổng quan": ${dashText.includes('Tổng quan')}`);
    await saveShot(admin, 'B14_admin_dashboard.png');

    // B15: Customer register + book tour 1 for 1 adult
    const email = `s605.may2.${Date.now() % 100000}@localtour.test`;
    await cust.get(`${base}/register`);
    await cust.wait(until.elementLocated(By.css('input[name="name"]')), 10000);
    await cust.findElement(By.css('input[name="name"]')).sendKeys('Khách Thử Máy Hai');
    await cust.findElement(By.css('input[name="email"]')).sendKeys(email);
    await cust.findElement(By.css('input[name="password"]')).sendKeys('MatKhauThu605!');
    await cust.findElement(By.css('input[name="password_confirm"]')).sendKeys('MatKhauThu605!');
    await cust.findElement(By.css('form[action$="/register"] button[type="submit"]')).click();
    await cust.wait(async () => !(await cust.getCurrentUrl()).endsWith('/register'), 15000);
    say(`B15 đăng ký ${email} -> ${new URL(await cust.getCurrentUrl()).pathname} (${stamp()})`);

    await cust.get(`${base}${tourPath}/book`);
    await cust.wait(until.elementLocated(By.css('#book-schedule')), 10000);
    await new Promise((r) => setTimeout(r, 1000));
    const schedLabel = await cust.executeScript('const s=document.querySelector("#book-schedule"); return s && s.selectedOptions[0] ? s.selectedOptions[0].innerText.trim() : "";');
    await cust.executeScript(`
        document.querySelectorAll('#book-passengers input[type="text"], #book-passengers input:not([type])').forEach(el => {
            if (!el.value) { el.value = 'Khách Thử Máy Hai'; el.dispatchEvent(new Event('input', {bubbles:true})); }
        });
        const ph = document.querySelector('#book-contact-phone');
        if (ph && !ph.value) { ph.value = '0900000602'; ph.dispatchEvent(new Event('input', {bubbles:true})); }
        const tc = document.querySelector('#book-terms');
        if (tc && !tc.checked) tc.click();
    `);
    await new Promise((r) => setTimeout(r, 400));
    await saveShot(cust, 'B15_booking_form.png');

    await cust.findElement(By.css('#book-review-btn')).click();
    await cust.wait(until.elementIsVisible(await cust.wait(until.elementLocated(By.css('#book-submit-btn')), 10000)), 10000);
    await cust.findElement(By.css('#book-submit-btn')).click();
    await cust.wait(async () => !(await cust.getCurrentUrl()).endsWith('/book'), 20000);
    await new Promise((r) => setTimeout(r, 1000));
    const payText = await bodyText(cust);
    const code = (payText.match(/LT\d{6}/) || [''])[0];
    say(`B15 đặt tour (lịch "${schedLabel}") -> URL=${new URL(await cust.getCurrentUrl()).pathname}; code=${code}; "Đã giữ chỗ cho đơn ${code}": ${payText.includes('Đã giữ chỗ cho đơn ' + code)}`);
    await saveShot(cust, 'B15_payment_page.png');

    // B16: Payment methods disabled without keys + admin sees booking
    say(`B16 trang thanh toán: "VNPay đang tạm ngưng": ${payText.includes('VNPay đang tạm ngưng')}; "VietQR đang tạm ngưng": ${payText.includes('VietQR đang tạm ngưng')}`);

    await cust.get(`${base}/bookings`);
    await new Promise((r) => setTimeout(r, 800));
    const mineText = await bodyText(cust);
    say(`B15 "Đơn của tôi": có ${code}: ${mineText.includes(code)}; "Chờ thanh toán": ${mineText.includes('Chờ thanh toán')}`);
    await saveShot(cust, 'B15_my_bookings.png');

    await admin.get(`${base}/admin/bookings`);
    await new Promise((r) => setTimeout(r, 800));
    const adminBkText = await bodyText(admin);
    say(`B16 quản trị "Đơn đặt tour": có ${code}: ${adminBkText.includes(code)} (${stamp()})`);
    await saveShot(admin, 'B16_admin_bookings.png');

    fs.writeFileSync(path.join(outDir, 'logs', 'B10_B16.txt'), log.join('\n') + '\n', 'utf8');
} finally {
    await admin.quit().catch(() => {});
    await cust.quit().catch(() => {});
    fs.rmSync(adminCtx.tmpDir, { recursive: true, force: true });
    fs.rmSync(custCtx.tmpDir, { recursive: true, force: true });
}
