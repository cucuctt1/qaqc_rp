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

async function api(path, status = 200) {
    const response = await request(path);
    assert.equal(response.status, status, path);
    return response.json();
}

test('TC-03: catalog supports search, empty results, destination filter and price sorting', async () => {
    const { data: { tours } } = await api('/api/tours');
    const featuredTour = tours.find((tour) => tour.tour_id === firstTour);
    assert.ok(featuredTour);

    const search = await api(`/api/tours?q=${encodeURIComponent(featuredTour.title)}`);
    assert.ok(search.data.tours.some((tour) => tour.tour_id === firstTour));
    const empty = await api('/api/tours?q=localtourqa-no-match-zzpec');
    assert.equal(empty.data.total, 0);
    assert.deepEqual(empty.data.tours, []);

    for (const sort of ['price_asc', 'price_desc']) {
        const params = new URLSearchParams({ destination_id: featuredTour.destination_id, sort });
        const filtered = (await api(`/api/tours?${params}`)).data.tours;
        assert.ok(filtered.length > 1);
        assert.ok(filtered.every((tour) => tour.destination_id === featuredTour.destination_id));
        const prices = filtered.map((tour) => tour.from_price_vnd).filter((price) => price !== null);
        assert.ok(new Set(prices).size > 1, 'Fixture contains distinct non-null prices');
        assert.deepEqual(prices, [...prices].sort((a, b) => sort === 'price_asc' ? a - b : b - a));
    }
});

test('TC-04: comparison accepts two or three public tours and rejects four', async () => {
    const catalog = await api('/api/tours');
    const ids = catalog.data.tours.slice(0, 4).map((tour) => tour.tour_id);
    assert.equal(ids.length, 4);
    for (const count of [2, 3]) {
        const selected = ids.slice(0, count);
        const result = await api(`/api/compare?ids=${selected.join(',')}`);
        assert.equal(result.success, true);
        assert.deepEqual(result.data.tours.map((tour) => tour.id), selected);
        assert.ok(result.data.rows.length > 0);
    }
    const limit = await api(`/api/compare?ids=${ids.join(',')}`, 422);
    assert.equal(limit.data.max, 3);
});

test('TC-08: departure availability reports the capacity boundary', async () => {
    const detail = await api(`/api/tours/${firstTour}`);
    for (const schedule of detail.data.schedules) {
        const path = `/api/schedules/${schedule.schedule_id}/availability`;
        const { data } = await api(path);
        if (!data.bookable || data.remaining < 1 || data.remaining > data.max_group_size || data.remaining >= 50) {
            continue;
        }
        assert.equal((await api(`${path}?people=${data.remaining}`)).data.enough, true);
        assert.equal((await api(`${path}?people=${data.remaining + 1}`)).data.enough, false);
        await api(`${path}?people=0`, 422);
        return;
    }
    assert.fail('No seeded departure has a usable capacity boundary');
});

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

async function signInAdmin({ verifyInvalid = false } = {}) {
    const page = await request('/admin/login');
    assert.equal(page.status, 200);
    const token = (await page.text()).match(/name="_csrf" value="([^"]+)"/)?.[1];
    assert.ok(token, 'Login page contains a CSRF token');
    const initialCookie = page.headers.get('set-cookie')?.split(';')[0];
    assert.ok(initialCookie, 'Login page sets a session cookie');

    if (verifyInvalid) {
        const rejected = await request('/admin/login', {
            method: 'POST',
            headers: { cookie: initialCookie },
            body: new URLSearchParams({
                email: 'admin@localtour.test', password: 'intentionally-incorrect', _csrf: token, next: '/admin',
            }),
        });
        assert.equal(rejected.status, 401);
        assert.match(await rejected.text(), /Email hoặc mật khẩu không đúng/);
    }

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
    return authenticatedCookie;
}

test('QA admin can sign in and open the dashboard', { skip: !process.env.LOCALTOUR_QA_ADMIN_PASSWORD }, async () => {
    const authenticatedCookie = await signInAdmin({ verifyInvalid: true });
    const dashboard = await request('/admin', { headers: { cookie: authenticatedCookie } });
    assert.equal(dashboard.status, 200);
    assert.match(await dashboard.text(), /id="admin-title"/);
});

test('Customer registration, booking price, hold and order visibility', async (context) => {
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
    const availabilityPath = `/api/schedules/${schedule.schedule_id}/availability`;
    const create = (body = form) => request('/api/bookings', { method: 'POST', headers: { cookie }, body });
    await context.test('TC-05: stale booking price is rejected without reserving capacity', async () => {
        const stalePrice = new URLSearchParams(form);
        stalePrice.set('expected_total', String(ticket.price_vnd - 1));
        const stale = await create(stalePrice);
        assert.equal(stale.status, 409);
        assert.equal((await stale.json()).data.total_vnd, ticket.price_vnd);
        assert.equal((await api(availabilityPath)).data.remaining, schedule.remaining);
    });
    const first = await create();
    const booking = await first.json();
    assert.equal(first.status, 201, booking.message);
    assert.ok(booking.data?.code);

    const duplicate = await create();
    assert.equal(duplicate.status, 200);
    assert.equal((await duplicate.json()).data?.code, booking.data.code);
    assert.equal((await api(availabilityPath)).data.remaining, schedule.remaining - 1);
    const checkout = await request(booking.data.url, { headers: { cookie } });
    assert.equal(checkout.status, 200);
    const paymentPage = await checkout.text();
    assert.ok(paymentPage.includes(booking.data.code));
    assert.match(paymentPage, /VNPay đang tạm ngưng/);
    assert.match(paymentPage, /VietQR đang tạm ngưng/);

    await context.test('TC-10: the customer order list shows the new order awaiting payment', async () => {
        const orders = await request('/bookings', { headers: { cookie } });
        assert.equal(orders.status, 200);
        const orderPage = await orders.text();
        assert.ok(orderPage.includes(booking.data.code));
        assert.match(orderPage, /Chờ thanh toán/);
    });

    await context.test('TC-22: admin finds and opens the new order', { skip: !process.env.LOCALTOUR_QA_ADMIN_PASSWORD }, async () => {
        const adminCookie = await signInAdmin();
        const orders = await request(`/admin/bookings?q=${encodeURIComponent(booking.data.code)}`, { headers: { cookie: adminCookie } });
        assert.equal(orders.status, 200);
        const adminPage = await orders.text();
        assert.ok(adminPage.includes(booking.data.code));
        const detailPath = adminPage.match(/href="([^\"]*\/admin\/bookings\/[a-f0-9-]{36})"/)?.[1];
        assert.ok(detailPath, 'Admin order list exposes a detail link');
        const adminDetail = await request(detailPath, { headers: { cookie: adminCookie } });
        assert.equal(adminDetail.status, 200);
        assert.ok((await adminDetail.text()).includes(booking.data.code));
    });
});
