import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { test } from 'node:test';

const BASE = 'http://127.0.0.1:8088';
const MYSQL = 'C:\\xampp\\mysql\\bin\\mysql.exe';
const DB = 'db_localtour_recovery_r2';

function sql(query) {
    return execFileSync(MYSQL, ['-h', '127.0.0.1', '-P', '3309', '-u', 'root', DB, '-N', '-B', '-e', query], {
        encoding: 'utf8',
    }).trim();
}

async function req(path, { cookie, form, method, headers = {} } = {}) {
    const opts = {
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
        headers: { ...(cookie ? { cookie } : {}), ...headers },
    };
    if (form !== undefined) {
        opts.method = method || 'POST';
        opts.body = form instanceof URLSearchParams ? form : new URLSearchParams(form);
    } else if (method) {
        opts.method = method;
    }
    return fetch(new URL(path, BASE), opts);
}

function getCookie(res, fallback) {
    const raw = res.headers.get('set-cookie');
    if (!raw) return fallback;
    return raw.split(';')[0];
}

function getCsrf(html) {
    const m = html.match(/name="_csrf"\s+value="([^"]+)"/) || html.match(/meta\s+name="csrf-token"\s+content="([^"]+)"/);
    assert.ok(m, 'CSRF token not found');
    return m[1];
}

async function adminLogin() {
    const r0 = await req('/admin/login');
    assert.equal(r0.status, 200);
    const csrf = getCsrf(await r0.text());
    const c0 = getCookie(r0);
    const r1 = await req('/admin/login', {
        cookie: c0,
        form: { email: 'admin@localtour.test', password: 'LocalTourQa2026!Admin', next: '/admin', _csrf: csrf },
    });
    assert.equal(r1.status, 303, `Admin login failed: status=${r1.status}`);
    const c1 = getCookie(r1, c0);
    await r1.body?.cancel();
    return c1;
}

async function registerCustomer() {
    const email = `qa-r2-${randomBytes(6).toString('hex')}@localtour.test`;
    const password = 'QaPassword2026!';
    const r0 = await req('/register');
    assert.equal(r0.status, 200);
    const csrf = getCsrf(await r0.text());
    const c0 = getCookie(r0);
    const r1 = await req('/register', {
        cookie: c0,
        form: { name: 'QA Round2 Tester', email, phone: '0901234567', password, password_confirm: password, _csrf: csrf },
    });
    assert.equal(r1.status, 303, `Register failed: status=${r1.status}`);
    const c1 = getCookie(r1, c0);
    await r1.body?.cancel();
    const userId = sql(`SELECT id FROM users WHERE email='${email}' LIMIT 1`);
    return { email, cookie: c1, userId };
}

test('TRN-DEF-004: Admin change request approves exact 100% refund (paid_vnd) and rejects +1 VND', async () => {
    const adminCookie = await adminLogin();
    const crId = randomUUID();
    const row = sql("SELECT b.id, b.user_id, b.status, b.total_vnd, b.policy_version FROM bookings b WHERE b.status='confirmed' AND NOT EXISTS (SELECT 1 FROM refunds rf JOIN payments p ON p.id=rf.payment_id WHERE p.booking_id=b.id) LIMIT 1");
    assert.ok(row, 'Need a confirmed unrefunded booking in seed DB');
    const [bookingId, userId, bStatus, totalVndStr, policyVer] = row.split('\t');
    const paidNow = Number(totalVndStr);

    const paidSum = Number(sql(`SELECT COALESCE(SUM(amount_vnd), 0) FROM payments WHERE booking_id='${bookingId}' AND status='paid'`));
    const effectivePaid = paidSum > 0 ? paidSum : paidNow;
    let tempPaymentId = null;
    if (paidSum === 0) {
        tempPaymentId = randomUUID();
        sql(`INSERT INTO payments (id, booking_id, method, amount_vnd, status, created_at, submitted_at, verified_at)
             VALUES ('${tempPaymentId}', '${bookingId}', 'vietqr', ${effectivePaid}, 'paid', NOW(), NOW(), NOW())`);
    }

    sql(`INSERT INTO booking_change_requests (id, booking_id, user_id, type, reason, status, booking_status, policy_version, paid_vnd, estimated_refund_vnd, created_at)
         VALUES ('${crId}', '${bookingId}', '${userId}', 'cancel', 'QA R2 100% refund boundary test', 'pending', '${bStatus}', ${policyVer}, ${effectivePaid}, ${effectivePaid}, NOW())`);

    try {
        const page = await req(`/admin/bookings/${bookingId}`, { cookie: adminCookie });
        assert.equal(page.status, 200);
        const csrf = getCsrf(await page.text());

        // +1 VND must be rejected (422)
        const rOver = await req(`/admin/change-requests/${crId}/decide`, {
            cookie: adminCookie,
            form: { _csrf: csrf, decision: 'approved', refund: String(effectivePaid + 1), note: 'Overpaid boundary test' },
        });
        assert.equal(rOver.status, 422, `Expected 422 for refund=paid+1 (${effectivePaid + 1}), got ${rOver.status}`);
        await rOver.body?.cancel();

        // Exact 100% paid must be accepted (303)
        const rExact = await req(`/admin/change-requests/${crId}/decide`, {
            cookie: adminCookie,
            form: { _csrf: csrf, decision: 'approved', refund: String(effectivePaid), note: 'Exact 100% refund QA R2' },
        });
        assert.equal(rExact.status, 303, `Expected 303 for exact 100% refund (${effectivePaid}), got ${rExact.status}`);
        await rExact.body?.cancel();
        const statusAfter = sql(`SELECT status FROM booking_change_requests WHERE id='${crId}'`);
        assert.equal(statusAfter, 'approved');
    } finally {
        sql(`DELETE rf FROM refunds rf JOIN payments p ON p.id=rf.payment_id WHERE p.booking_id='${bookingId}' AND rf.amount_vnd=${effectivePaid}`);
        sql(`DELETE FROM booking_change_requests WHERE id='${crId}'`);
        if (tempPaymentId) sql(`DELETE FROM payments WHERE id='${tempPaymentId}'`);
        sql(`UPDATE bookings SET status='${bStatus}' WHERE id='${bookingId}'`);
    }
});

test('TRN-DEF-006: Admin settings accepts commission_percent=100 and rejects 100.01', async () => {
    const adminCookie = await adminLogin();
    const orig = sql("SELECT value FROM settings WHERE name='commission_percent' LIMIT 1") || '10';
    const holdOrig = sql("SELECT value FROM settings WHERE name='hold_minutes' LIMIT 1") || '15';
    const bookingCutoffOrig = sql("SELECT value FROM settings WHERE name='booking_cutoff_minutes' LIMIT 1") || '60';
    const cutoffOrig = sql("SELECT value FROM settings WHERE name='vietqr_cutoff_hours' LIMIT 1") || '24';

    const page = await req('/admin/settings', { cookie: adminCookie });
    assert.equal(page.status, 200);
    const csrf = getCsrf(await page.text());

    try {
        const rOver = await req('/admin/settings', {
            cookie: adminCookie,
            form: { _csrf: csrf, commission_percent: '100.01', hold_minutes: holdOrig, booking_cutoff_minutes: bookingCutoffOrig, vietqr_cutoff_hours: cutoffOrig },
        });
        assert.equal(rOver.status, 422, `Expected 422 for commission_percent=100.01, got ${rOver.status}`);
        await rOver.body?.cancel();

        const rExact = await req('/admin/settings', {
            cookie: adminCookie,
            form: { _csrf: csrf, commission_percent: '100', hold_minutes: holdOrig, booking_cutoff_minutes: bookingCutoffOrig, vietqr_cutoff_hours: cutoffOrig },
        });
        assert.equal(rExact.status, 303, `Expected 303 for commission_percent=100, got ${rExact.status}`);
        await rExact.body?.cancel();
        const val = sql("SELECT value FROM settings WHERE name='commission_percent' LIMIT 1");
        assert.equal(Number(val), 100);
    } finally {
        await req('/admin/settings', {
            cookie: adminCookie,
            form: { _csrf: csrf, commission_percent: orig, hold_minutes: holdOrig, booking_cutoff_minutes: bookingCutoffOrig, vietqr_cutoff_hours: cutoffOrig },
        });
    }
});

test('TRN-DEF-008: Review content rejects 9 chars and accepts exact 10 chars', async () => {
    const { cookie, userId } = await registerCustomer();
    const tourId = 'c0000000-0000-4000-8000-000000000001';
    const schedId = sql(`SELECT s.id FROM schedules s JOIN bookings b ON b.schedule_id=s.id WHERE s.tour_id='${tourId}' AND b.status='completed' LIMIT 1`);
    assert.ok(schedId, 'Schedule found');
    const bookingId = randomUUID();
    const code = 'QAR2' + randomBytes(3).toString('hex').toUpperCase();

    sql(`INSERT INTO bookings (id, user_id, schedule_id, code, contact_name, contact_email, contact_phone, status, total_vnd, policy_version, created_at)
         VALUES ('${bookingId}', '${userId}', '${schedId}', '${code}', 'QA R2', 'qa@localtour.test', '0901234567', 'completed', 500000, 1, NOW())`);

    try {
        const page = await req(`/tours/${tourId}`, { cookie });
        assert.equal(page.status, 200);
        const csrf = getCsrf(await page.text());

        // 9 chars -> rejected
        const r9 = await req(`/bookings/${code}/review`, {
            cookie,
            form: { _csrf: csrf, rating: '5', content: '123456789' },
        });
        const count9 = Number(sql(`SELECT COUNT(*) FROM reviews WHERE booking_id='${bookingId}'`));
        assert.equal(count9, 0, `Expected 0 reviews for 9-char content, got ${count9} (HTTP ${r9.status})`);
        await r9.body?.cancel();

        // 10 chars -> accepted
        const r10 = await req(`/bookings/${code}/review`, {
            cookie,
            form: { _csrf: csrf, rating: '5', content: '1234567890' },
        });
        const count10 = Number(sql(`SELECT COUNT(*) FROM reviews WHERE booking_id='${bookingId}'`));
        assert.equal(count10, 1, `Expected 1 review for 10-char content, got ${count10} (HTTP ${r10.status})`);
        await r10.body?.cancel();
    } finally {
        sql(`DELETE FROM reviews WHERE booking_id='${bookingId}'`);
        sql(`DELETE FROM bookings WHERE id='${bookingId}'`);
    }
});

test('TRN-DEF-009: Tour comments accept 500 & 1000 chars, reject 1001 chars, and has_more=false at exact total', async () => {
    const { cookie } = await registerCustomer();
    const tourId = 'c0000000-0000-4000-8000-000000000002';
    const page = await req(`/tours/${tourId}`, { cookie });
    assert.equal(page.status, 200);
    const csrf = getCsrf(await page.text());

    const createdIds = [];
    try {
        const r500 = await req(`/api/tours/${tourId}/comments`, {
            cookie,
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json', 'X-CSRF-Token': csrf },
            form: { _csrf: csrf, content: 'A'.repeat(500) },
        });
        assert.equal(r500.status, 201, `Expected 201 for 500-char comment, got ${r500.status}`);
        const d500 = await r500.json();
        const id500 = d500?.data?.comment?.id || d500?.comment?.id;
        if (id500) createdIds.push(id500);

        const r1000 = await req(`/api/tours/${tourId}/comments`, {
            cookie,
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json', 'X-CSRF-Token': csrf },
            form: { _csrf: csrf, content: 'B'.repeat(1000) },
        });
        assert.equal(r1000.status, 201, `Expected 201 for 1000-char comment, got ${r1000.status}`);
        const d1000 = await r1000.json();
        const id1000 = d1000?.data?.comment?.id || d1000?.comment?.id;
        if (id1000) createdIds.push(id1000);

        const r1001 = await req(`/api/tours/${tourId}/comments`, {
            cookie,
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json', 'X-CSRF-Token': csrf },
            form: { _csrf: csrf, content: 'C'.repeat(1001) },
        });
        assert.equal(r1001.status, 422, `Expected 422 for 1001-char comment, got ${r1001.status}`);
        await r1001.body?.cancel();

        const rList = await req(`/api/tours/${tourId}/comments?limit=50&offset=0`);
        assert.equal(rList.status, 200);
        const listData = await rList.json();
        const payload = listData.data || listData;
        const total = Number(payload.total);
        assert.ok(total >= 2, `Expected at least 2 comments, got ${total}`);
        const totalPages = Math.ceil(total / 10);
        const rExact = await req(`/api/tours/${tourId}/comments?limit=10&page=${totalPages}`);
        const exactData = await rExact.json();
        const exactPayload = exactData.data || exactData;
        assert.equal(exactPayload.has_more, false, `Expected has_more=false on last page ${totalPages} (total=${total})`);
    } finally {
        for (const id of createdIds) {
            sql(`DELETE FROM tour_comments WHERE id='${id}'`);
        }
    }
});

test('TRN-DEF-010: Social API accepts exact 60 IDs and rejects 61 IDs (HTTP 400)', async () => {
    const ids60 = Array.from({ length: 60 }, (_, i) => `c0000000-0000-4000-8000-${String(i + 1).padStart(12, '0')}`).join(',');
    const ids61 = ids60 + ',c0000000-0000-4000-8000-000000000061';

    const r60 = await req(`/api/social/tours?ids=${ids60}`);
    assert.equal(r60.status, 200, `Expected 200 for 60 IDs, got ${r60.status}`);
    await r60.body?.cancel();

    const r61 = await req(`/api/social/tours?ids=${ids61}`);
    assert.equal(r61.status, 400, `Expected 400 for 61 IDs, got ${r61.status}`);
    await r61.body?.cancel();
});
