import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { test } from 'node:test';

const baseUrl = 'http://127.0.0.1:8088';
const firstTour = 'c0000000-0000-4000-8000-000000000001';

function request(path, options = {}) {
    return fetch(new URL(path, baseUrl), {
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
        ...options,
    });
}

test('Tour list renders the catalog', async () => {
    const response = await request('/tours');
    assert.equal(response.status, 200);
    assert.match(await response.text(), /id="feed-title"/);
});

test('Seeded tour detail renders the tour heading', async () => {
    const response = await request(`/tours/${firstTour}`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /class="lt-detail-head__title"/);
});

test('Unknown tour returns 404', async () => {
    const response = await request('/tours/c0000000-0000-4000-8000-000000009999');
    assert.equal(response.status, 404);
    await response.body?.cancel();
});

test('Guest is redirected from the admin dashboard', async () => {
    const response = await request('/admin');
    assert.ok([302, 303].includes(response.status));
    assert.equal(new URL(response.headers.get('location'), baseUrl).pathname, '/admin/login');
    await response.body?.cancel();
});

test('QA admin can sign in and open the dashboard', { skip: !process.env.LOCALTOUR_QA_ADMIN_PASSWORD }, async () => {
    const page = await request('/admin/login');
    assert.equal(page.status, 200);
    const token = (await page.text()).match(/name="_csrf" value="([^"]+)"/)?.[1];
    assert.ok(token, 'Login page contains a CSRF token');
    const initialCookie = page.headers.get('set-cookie')?.split(';')[0];
    assert.ok(initialCookie, 'Login page sets a session cookie');

    const rejected = await request('/admin/login', {
        method: 'POST',
        headers: { cookie: initialCookie },
        body: new URLSearchParams({
            email: 'admin@localtour.test', password: 'intentionally-incorrect', _csrf: token, next: '/admin',
        }),
    });
    assert.equal(rejected.status, 401);
    assert.match(await rejected.text(), /Email hoặc mật khẩu không đúng/);

    const login = await request('/admin/login', {
        method: 'POST',
        headers: { cookie: initialCookie },
        body: new URLSearchParams({
            email: 'admin@localtour.test',
            password: process.env.LOCALTOUR_QA_ADMIN_PASSWORD,
            _csrf: token,
            next: '/admin',
        }),
    });
    assert.ok([302, 303].includes(login.status), `Login status ${login.status}`);
    assert.equal(new URL(login.headers.get('location'), baseUrl).pathname, '/admin');
    const authenticatedCookie = login.headers.get('set-cookie')?.split(';')[0] ?? initialCookie;
    await login.body?.cancel();
    const dashboard = await request('/admin', { headers: { cookie: authenticatedCookie } });
    assert.equal(dashboard.status, 200);
    assert.match(await dashboard.text(), /id="admin-title"/);
});

test('Customer registration, booking, hold, and duplicate submission', async () => {
    const email = `qa-${randomBytes(8).toString('hex')}@localtour.test`;
    const password = randomBytes(14).toString('hex');
    const registerPage = await request('/register');
    const registerToken = (await registerPage.text()).match(/name="_csrf" value="([^"]+)"/)?.[1];
    const guestCookie = registerPage.headers.get('set-cookie')?.split(';')[0];
    assert.ok(registerToken && guestCookie);
    const register = await request('/register', {
        method: 'POST',
        headers: { cookie: guestCookie },
        body: new URLSearchParams({
            name: 'QA Customer', email, phone: '0900000000', password,
            password_confirm: password, _csrf: registerToken, next: '/tours',
        }),
    });
    assert.ok([302, 303].includes(register.status), `Registration status ${register.status}`);
    const cookie = register.headers.get('set-cookie')?.split(';')[0] ?? guestCookie;
    await register.body?.cancel();
    const bookingForm = await request(`/tours/${firstTour}/book`, { headers: { cookie } });
    assert.equal(bookingForm.status, 200);
    const html = await bookingForm.text();
    const csrf = html.match(/name="_csrf" value="([^"]+)"/)?.[1];
    const requestToken = html.match(/name="request_token" value="([^"]+)"/)?.[1];
    assert.ok(csrf && requestToken);

    const detailResponse = await request(`/api/tours/${firstTour}`);
    const { data } = await detailResponse.json();
    const schedule = data.schedules.find((item) => item.remaining >= 2);
    assert.ok(schedule, 'A seeded departure has capacity for the test');
    const ticket = data.tickets.find((item) => item.schedule_id === schedule.schedule_id && item.name === 'adult');
    assert.ok(ticket, 'The seeded departure has an adult ticket');
    const form = new URLSearchParams({
        _csrf: csrf, request_token: requestToken, schedule_id: schedule.schedule_id,
        contact_name: 'QA Customer', contact_email: email, contact_phone: '0900000000',
        'passengers[0][ticket_type_id]': ticket.ticket_type_id,
        'passengers[0][full_name]': 'QA Customer', expected_total: String(ticket.price_vnd), terms: '1',
    });
    const create = () => request('/api/bookings', { method: 'POST', headers: { cookie }, body: form });
    const first = await create();
    const booking = await first.json();
    assert.equal(first.status, 201, booking.message);
    assert.ok(booking.data?.code);

    const duplicate = await create();
    assert.equal(duplicate.status, 200);
    assert.equal((await duplicate.json()).data?.code, booking.data.code);
    const checkout = await request(booking.data.url, { headers: { cookie } });
    assert.equal(checkout.status, 200);
    const paymentPage = await checkout.text();
    assert.ok(paymentPage.includes(booking.data.code));
    assert.match(paymentPage, /VNPay đang tạm ngưng/);
    assert.match(paymentPage, /VietQR đang tạm ngưng/);
});
