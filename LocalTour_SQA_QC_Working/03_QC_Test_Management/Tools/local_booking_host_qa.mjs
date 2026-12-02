import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { test } from 'node:test';

const primary = 'http://127.0.0.1:8088';
const secondary = 'http://127.0.0.1:8089';
const tourId = 'c0000000-0000-4000-8000-000000000001';
const hosts = [
    { email: 'hanoilocal@localtour.test', provider: 'b0000000-0000-4000-8000-000000000001', tour: tourId,
        booking: '10000000-0000-4000-8000-000000000001', code: 'LT812768' },
    { email: 'phocostories@localtour.test', provider: 'b0000000-0000-4000-8000-000000000002', tour: 'c0000000-0000-4000-8000-000000000002',
        booking: '10000000-0000-4000-8000-000000000005', code: 'LT995361' },
];

function request(route, { base = primary, cookie, form } = {}) {
    const url = new URL(route, base);
    assert.equal(url.origin, base, 'Only the designated local QA server may receive requests');
    return fetch(url, {
        redirect: 'manual',
        signal: AbortSignal.timeout(10000),
        headers: cookie ? { cookie } : {},
        ...(form && { method: 'POST', body: new URLSearchParams(form) }),
    });
}

function input(html, name) {
    const value = html.match(new RegExp(`name="${name}" value="([^"]+)"`))?.[1];
    assert.ok(value, `Expected form input ${name}`);
    return value;
}

function session(response) {
    return response.headers.get('set-cookie')?.split(';')[0];
}

async function submitAccount(route, fields) {
    const initial = await request(route);
    assert.equal(initial.status, 200);
    const csrf = input(await initial.text(), '_csrf');
    const cookie = session(initial);
    assert.ok(cookie);
    const response = await request(route, { cookie, form: { ...fields, _csrf: csrf } });
    assert.equal(response.status, 303, `${route} should redirect after successful submission`);
    const authenticated = session(response);
    await response.body?.cancel();
    return authenticated ?? cookie;
}

async function customer() {
    const email = `qa-capacity-${randomBytes(8).toString('hex')}@localtour.test`;
    const password = randomBytes(16).toString('hex');
    const cookie = await submitAccount('/register', {
        name: 'QA Capacity Customer', email, phone: '0900000000', password,
        password_confirm: password, next: '/tours',
    });
    return { cookie, email };
}

function databaseSnapshot(id) {
    assert.match(id, /^[a-f0-9-]{36}$/);
    const sql = `SELECT remaining, (SELECT COUNT(*) FROM bookings WHERE schedule_id = schedules.id),
      (SELECT COALESCE(SUM(ticket_line.quantity), 0) FROM bookings AS booking
       JOIN booking_lines AS ticket_line ON ticket_line.booking_id = booking.id
       WHERE booking.schedule_id = schedules.id AND booking.status = 'awaiting_payment')
      FROM schedules WHERE id = '${id}' AND DATABASE() = 'db_localtour_qa' AND @@port = 3308`;
    const output = execFileSync('C:\\xampp\\mysql\\bin\\mysql.exe', [
        '--no-defaults', '--protocol=TCP', '-h', '127.0.0.1', '-P', '3308', '-u', 'root',
        '-D', 'db_localtour_qa', '-N', '-e', sql,
    ], { encoding: 'utf8', windowsHide: true }).trim();
    assert.match(output, /^\d+\t\d+\t\d+$/);
    const [remaining, orders, held] = output.split('\t').map(Number);
    return { remaining, orders, held };
}

async function eligibleDepartures() {
    const response = await request(`/api/tours/${tourId}`);
    assert.equal(response.status, 200);
    const { data: detail } = await response.json();
    const candidates = [];
    for (const schedule of detail.schedules) {
        const status = await request(`/api/schedules/${schedule.schedule_id}/availability`);
        const { data } = await status.json();
        const ticket = detail.tickets.find((item) => item.schedule_id === schedule.schedule_id && item.name === 'adult');
        if (data?.bookable && ticket && data.remaining >= 2 && data.remaining <= 10 && data.remaining < data.max_group_size) {
            candidates.push({ id: schedule.schedule_id, remaining: data.remaining, ticket });
        }
    }
    assert.ok(candidates.length >= 2, 'Need two distinct seeded departures with capacity for fresh runs');
    return candidates;
}

async function prepareBooking(account, schedule, people, base = primary) {
    const page = await request(`/tours/${tourId}/book?schedule_id=${schedule.id}`, { base, cookie: account.cookie });
    assert.equal(page.status, 200);
    const html = await page.text();
    const form = {
        _csrf: input(html, '_csrf'), request_token: input(html, 'request_token'), schedule_id: schedule.id,
        contact_name: 'QA Capacity Customer', contact_email: account.email, contact_phone: '0900000000',
        expected_total: String(people * schedule.ticket.price_vnd), terms: '1',
    };
    for (let index = 0; index < people; index++) {
        form[`passengers[${index}][ticket_type_id]`] = schedule.ticket.ticket_type_id;
        form[`passengers[${index}][full_name]`] = `QA Passenger ${index + 1}`;
    }
    return async () => {
        const response = await request('/api/bookings', { base, cookie: account.cookie, form });
        const payload = await response.json();
        return { status: response.status, reason: payload.data?.reason, message: payload.message };
    };
}

test('TC-08: real bookings at capacity, above capacity, and two requests for the last seat', async (context) => {
    const [boundary, race] = await eligibleDepartures();
    const [first, second] = await Promise.all([customer(), customer()]);

    await context.test('one above capacity is refused; booking exactly the remaining seats succeeds', async () => {
        const before = databaseSnapshot(boundary.id);
        const over = await (await prepareBooking(first, boundary, before.remaining + 1))();
        assert.equal(over.status, 409, over.message);
        assert.equal(over.reason, 'no_seats');
        assert.deepEqual(databaseSnapshot(boundary.id), before);

        const exact = await (await prepareBooking(first, boundary, before.remaining))();
        assert.equal(exact.status, 201, exact.message);
        const after = databaseSnapshot(boundary.id);
        assert.deepEqual(after, { remaining: 0, orders: before.orders + 1, held: before.held + before.remaining });
        context.diagnostic(JSON.stringify({ case: 'exact-capacity', before, after, overStatus: over.status, exactStatus: exact.status }));
    });

    await context.test('two separate PHP workers compete for the last seat', async () => {
        const before = databaseSnapshot(race.id);
        const setup = await (await prepareBooking(first, race, before.remaining - 1))();
        assert.equal(setup.status, 201, setup.message);
        const oneLeft = databaseSnapshot(race.id);
        assert.equal(oneLeft.remaining, 1);
        const [a, b] = await Promise.all([prepareBooking(first, race, 1), prepareBooking(second, race, 1, secondary)]);
        const responses = await Promise.all([a(), b()]);
        assert.deepEqual(responses.map(({ status }) => status).sort(), [201, 409], JSON.stringify(responses));
        assert.equal(responses.find(({ status }) => status === 409).reason, 'no_seats');
        const after = databaseSnapshot(race.id);
        assert.deepEqual(after, { remaining: 0, orders: oneLeft.orders + 1, held: oneLeft.held + 1 });
        context.diagnostic(JSON.stringify({ case: 'last-seat', workers: [8088, 8089], before: oneLeft, after, statuses: responses.map(({ status }) => status) }));
    });
});

test('TC-25–TC-27: seeded providers sign in and see only their own tours and orders', async (context) => {
    const adminPassword = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    assert.ok(adminPassword, 'Expected a disposable QA administrator password');
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password: adminPassword, next: '/admin' });
    const cookies = [];
    for (const host of hosts) {
        const password = randomBytes(16).toString('hex');
        const edit = await request(`/admin/providers/${host.provider}/edit`, { cookie: admin });
        assert.equal(edit.status, 200);
        const csrf = input(await edit.text(), '_csrf');
        const update = await request(`/admin/providers/${host.provider}/password`, { cookie: admin, form: { password, _csrf: csrf } });
        assert.equal(update.status, 303);
        assert.equal(new URL(update.headers.get('location'), primary).searchParams.get('msg'), 'password_set');
        await update.body?.cancel();
        cookies.push(await submitAccount('/host/login', { email: host.email, password, next: '/host/tours' }));
    }

    for (const [index, host] of hosts.entries()) {
        const cookie = cookies[index];
        const other = hosts[1 - index];
        await context.test(`Provider ${index + 1} sees its own records in both lists`, async () => {
            const tours = await request('/host/tours', { cookie });
            assert.equal(tours.status, 200);
            const tourHtml = await tours.text();
            assert.ok(tourHtml.includes(`/host/tours/${host.tour}`));
            assert.ok(!tourHtml.includes(`/host/tours/${other.tour}`));
            const bookings = await request('/host/bookings', { cookie });
            assert.equal(bookings.status, 200);
            const bookingHtml = await bookings.text();
            assert.ok(bookingHtml.includes(`/host/bookings/${host.booking}`));
            assert.ok(!bookingHtml.includes(`/host/bookings/${other.booking}`));
            const detail = await request(`/host/bookings/${host.booking}`, { cookie });
            assert.equal(detail.status, 200);
            assert.ok((await detail.text()).includes(host.code));
            const ownTour = await request(`/host/tours/${host.tour}`, { cookie });
            assert.equal(ownTour.status, 200);
            await ownTour.body?.cancel();
        });
        await context.test(`Provider ${index + 1} has no access to the other fixture or admin portal`, async () => {
            const ownOrder = await request(`/host/bookings/${host.booking}`, { cookie });
            assert.ok(!(await ownOrder.text()).includes('/admin/bookings/'));
            for (const route of [`/host/tours/${other.tour}`, `/host/bookings/${other.booking}`]) {
                const restricted = await request(route, { cookie });
                assert.equal(restricted.status, 404);
                await restricted.body?.cancel();
            }
            const adminPortal = await request('/admin', { cookie });
            assert.equal(adminPortal.status, 403);
            await adminPortal.body?.cancel();
        });
    }

    await context.test('TC-26: owner can create and discard a revision of an approved tour', async () => {
        const [owner, other] = cookies;
        const originalPath = `/host/tours/${hosts[0].tour}`;
        const original = await request(originalPath, { cookie: owner });
        assert.equal(original.status, 200);
        const originalPage = await original.text();
        assert.ok(originalPage.includes(`${originalPath}/revision`), 'The approved tour offers the revision action');
        const create = await request(`${originalPath}/revision`, { cookie: owner, form: { _csrf: input(originalPage, '_csrf') } });
        assert.equal(create.status, 303);
        const revision = new URL(create.headers.get('location'), primary);
        await create.body?.cancel();
        assert.equal(revision.searchParams.get('msg'), 'revision_started');
        assert.notEqual(revision.pathname, originalPath);
        assert.match(revision.pathname, /^\/host\/tours\/[a-f0-9-]{36}$/);
        try {
            const ownerEdit = await request(`${revision.pathname}/edit`, { cookie: owner });
            assert.equal(ownerEdit.status, 200);
            await ownerEdit.body?.cancel();
            const restricted = await request(revision.pathname, { cookie: other });
            assert.equal(restricted.status, 404);
            await restricted.body?.cancel();
        } finally {
            const page = await request(revision.pathname, { cookie: owner });
            assert.equal(page.status, 200);
            const token = input(await page.text(), '_csrf');
            const discard = await request(`${revision.pathname}/revision/discard`, { cookie: owner, form: { _csrf: token } });
            const destination = new URL(discard.headers.get('location'), primary);
            assert.equal(discard.status, 303);
            assert.equal(destination.pathname, originalPath);
            assert.equal(destination.searchParams.get('msg'), 'revision_discarded');
            await discard.body?.cancel();
        }
        const discarded = await request(revision.pathname, { cookie: owner });
        assert.equal(discarded.status, 404);
        await discarded.body?.cancel();
        const publicTour = await request(`/tours/${hosts[0].tour}`);
        assert.equal(publicTour.status, 200);
        await publicTour.body?.cancel();
    });
});
