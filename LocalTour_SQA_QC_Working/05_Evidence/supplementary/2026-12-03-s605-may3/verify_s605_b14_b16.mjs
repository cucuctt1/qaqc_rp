// S6-05 máy 3, bước B14–B16 trên PHP built-in server (http://127.0.0.1:8080), Chrome thật (headless).
// usage: node s605_b14_b16.mjs <admin_pw_file> <out_dir>
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const [pwFile, outDir] = process.argv.slice(2);
const adminPw = fs.readFileSync(pwFile, "utf8").trim();
const base = "http://127.0.0.1:8080";
const shots = path.join(outDir, "shots");
const log = [];
const say = (s) => { log.push(s); console.log(s); };
const stamp = () => new Date().toTimeString().slice(0, 8);

const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
say(`Chrome ${browser.version()}  (${stamp()})`);
const text = async (page, sel = "main") => (await page.locator(sel).first().innerText().catch(() => "")).replace(/\s+/g, " ");

// ---------- B14: admin login sai rồi đúng ----------
const admin = await (await browser.newContext({ viewport: { width: 1366, height: 900 } })).newPage();
await admin.goto(`${base}/admin/login`);
await admin.fill('input[name="email"]', "admin@localtour.test");
await admin.fill('input[name="password"]', "sai-mat-khau-123");
await Promise.all([admin.waitForLoadState("load"), admin.click('form[action$="/admin/login"] button[type="submit"]')]);
const wrongMsg = (await text(admin, "body")).includes("Email hoặc mật khẩu không đúng.");
say(`B14 sai mật khẩu → "Email hoặc mật khẩu không đúng.": ${wrongMsg}  (${stamp()})`);
await admin.screenshot({ path: path.join(shots, "B14_admin_wrong_password.png") });
await admin.fill('input[name="password"]', adminPw);
await Promise.all([admin.waitForURL((u) => !u.pathname.endsWith("/admin/login"), { timeout: 15000 }), admin.click('form[action$="/admin/login"] button[type="submit"]')]);
const dash = await text(admin, "body");
say(`B14 đúng mật khẩu → URL ${new URL(admin.url()).pathname}, có "Tổng quan": ${dash.includes("Tổng quan")}`);
await admin.screenshot({ path: path.join(shots, "B14_admin_dashboard.png") });

// ---------- B15: khách đăng ký, đặt tour 1 cho 1 người lớn ----------
const cctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
const cust = await cctx.newPage();
const email = `s605.may3.${Date.now() % 100000}@localtour.test`;
await cust.goto(`${base}/register`);
await cust.fill('input[name="name"]', "Khách Thử Máy Ba");
await cust.fill('input[name="email"]', email);
await cust.fill('input[name="password"]', "MatKhauThu605!");
await cust.fill('input[name="password_confirm"]', "MatKhauThu605!");
await Promise.all([cust.waitForURL((u) => !u.pathname.endsWith("/register"), { timeout: 15000 }), cust.click('form[action$="/register"] button[type="submit"]')]);
say(`B15 đăng ký ${email} → ${new URL(cust.url()).pathname}  (${stamp()})`);

const tour = "/tours/c0000000-0000-4000-8000-000000000001";
await cust.goto(`${base}${tour}/book`);
await cust.waitForLoadState("networkidle");
// số khách: mặc định 1 người lớn; ghi lại những gì trang đang chọn
const ticketsText = await text(cust, "#book-tickets");
say(`B15 trang đặt: lịch "${(await cust.locator("#book-schedule option:checked").innerText()).trim()}"; vé: ${ticketsText.slice(0, 160)}`);
for (const input of await cust.locator("#book-passengers input[type=text], #book-passengers input:not([type])").all()) {
    if (!(await input.inputValue())) await input.fill("Khách Thử Máy Ba");
}
if (!(await cust.inputValue("#book-contact-phone"))) await cust.fill("#book-contact-phone", "0900000605");
await cust.check("#book-terms");
await cust.screenshot({ path: path.join(shots, "B15_booking_form.png"), fullPage: true });
await cust.click("#book-review-btn");
await cust.locator("#book-submit-btn").waitFor({ state: "visible", timeout: 10000 });
await Promise.all([cust.waitForURL((u) => !u.pathname.endsWith("/book"), { timeout: 20000 }), cust.click("#book-submit-btn")]);
await cust.waitForLoadState("networkidle");
const payPage = await text(cust, "body");
const code = (payPage.match(/LT\d{6}/) || [""])[0];
say(`B15 sau khi đặt → ${new URL(cust.url()).pathname}; "Đã giữ chỗ cho đơn ${code}": ${payPage.includes(`Đã giữ chỗ cho đơn ${code}`)}`);
await cust.screenshot({ path: path.join(shots, "B15_payment_page.png"), fullPage: true });

// ---------- B16: trang thanh toán khi chưa có khóa ----------
say(`B16 trang thanh toán: "VNPay đang tạm ngưng": ${payPage.includes("VNPay đang tạm ngưng")}; "VietQR đang tạm ngưng": ${payPage.includes("VietQR đang tạm ngưng")}`);

await cust.goto(`${base}/bookings`);
const mine = await text(cust, "body");
say(`B15 "Đơn của tôi": có ${code}: ${mine.includes(code)}; "Chờ thanh toán": ${mine.includes("Chờ thanh toán")}`);
await cust.screenshot({ path: path.join(shots, "B15_my_bookings.png"), fullPage: true });

await admin.goto(`${base}/admin/bookings`);
const list = await text(admin, "body");
say(`B16 quản trị "Đơn đặt tour": có ${code}: ${list.includes(code)}  (${stamp()})`);
await admin.screenshot({ path: path.join(shots, "B16_admin_bookings.png"), fullPage: true });

fs.writeFileSync(path.join(outDir, "logs", "B14_B16.txt"), log.join("\n") + "\n", "utf8");
await browser.close();
