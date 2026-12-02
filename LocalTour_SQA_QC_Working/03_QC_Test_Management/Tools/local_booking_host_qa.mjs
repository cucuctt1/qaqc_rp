import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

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
    const { response, cookie } = await formRequest(route, fields);
    assert.equal(response.status, 303, `${route} should redirect after successful submission`);
    const authenticated = session(response);
    await response.body?.cancel();
    return authenticated ?? cookie;
}

async function formRequest(route, fields) {
    const initial = await request(route);
    assert.equal(initial.status, 200);
    const csrf = input(await initial.text(), '_csrf');
    const cookie = session(initial);
    assert.ok(cookie);
    const response = await request(route, { cookie, form: { ...fields, _csrf: csrf } });
    return { response, cookie };
}

async function customer() {
    const email = `qa-capacity-${randomBytes(8).toString('hex')}@localtour.test`;
    const password = randomBytes(16).toString('hex');
    const cookie = await submitAccount('/register', {
        name: 'QA Capacity Customer', email, phone: '0900000000', password,
        password_confirm: password, next: '/tours',
    });
    return { cookie, email, password };
}

function qaDatabase(sql) {
    return execFileSync('C:\\xampp\\mysql\\bin\\mysql.exe', [
        '--no-defaults', '--default-character-set=utf8mb4', '--protocol=TCP', '-h', '127.0.0.1', '-P', '3308', '-u', 'root',
        '-D', 'db_localtour_qa', '-N', '-e', sql,
    ], { encoding: 'utf8', windowsHide: true }).trim();
}

function databaseSnapshot(id) {
    assert.match(id, /^[a-f0-9-]{36}$/);
    const output = qaDatabase(`SELECT remaining, (SELECT COUNT(*) FROM bookings WHERE schedule_id = schedules.id),
      (SELECT COALESCE(SUM(ticket_line.quantity), 0) FROM bookings AS booking
       JOIN booking_lines AS ticket_line ON ticket_line.booking_id = booking.id
       WHERE booking.schedule_id = schedules.id AND booking.status = 'awaiting_payment')
      FROM schedules WHERE id = '${id}' AND DATABASE() = 'db_localtour_qa' AND @@port = 3308`);
    assert.match(output, /^\d+\t\d+\t\d+$/);
    const [remaining, orders, held] = output.split('\t').map(Number);
    return { remaining, orders, held };
}

async function eligibleDepartures({ capacityBoundary = true } = {}) {
    const response = await request(`/api/tours/${tourId}`);
    assert.equal(response.status, 200);
    const { data: detail } = await response.json();
    const candidates = [];
    for (const schedule of detail.schedules) {
        const status = await request(`/api/schedules/${schedule.schedule_id}/availability`);
        const { data } = await status.json();
        const ticket = detail.tickets.find((item) => item.schedule_id === schedule.schedule_id && item.name === 'adult');
        if (data?.bookable && ticket && data.remaining >= 2
            && (!capacityBoundary || (data.remaining <= 10 && data.remaining < data.max_group_size))) {
            candidates.push({ id: schedule.schedule_id, remaining: data.remaining, ticket });
        }
    }
    if (capacityBoundary) {
        assert.ok(candidates.length >= 2, 'Need two distinct seeded departures with capacity for fresh runs');
    }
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
        return { status: response.status, reason: payload.data?.reason, message: payload.message,
            code: payload.data?.code, requestToken: form.request_token };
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
        assert.deepEqual(responses.map(({ status }) => status).sort(), [201, 409]);
        assert.equal(responses.find(({ status }) => status === 409).reason, 'no_seats');
        const after = databaseSnapshot(race.id);
        assert.deepEqual(after, { remaining: 0, orders: oneLeft.orders + 1, held: oneLeft.held + 1 });
        context.diagnostic(JSON.stringify({ case: 'last-seat', workers: [8088, 8089], before: oneLeft, after, statuses: responses.map(({ status }) => status) }));
    });
});

async function pageText(route, cookie) {
    const response = await request(route, { cookie });
    assert.equal(response.status, 200, route);
    return response.text();
}

async function redirectFrom(route, tokenPage, cookie, fields, message) {
    const csrf = input(await pageText(tokenPage, cookie), '_csrf');
    const response = await request(route, { cookie, form: { ...fields, _csrf: csrf } });
    assert.equal(response.status, 303, route);
    const destination = new URL(response.headers.get('location'), primary);
    assert.equal(destination.origin, primary);
    assert.equal(destination.searchParams.get('msg'), message);
    await response.body?.cancel();
    return destination.pathname;
}

test('TC-25–TC-26 follow-up: provider account states and tour approval lifecycle', async (context) => {
    const adminPassword = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    assert.ok(adminPassword);
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password: adminPassword, next: '/admin' });
    const customerAccount = await customer();
    const unique = randomBytes(6).toString('hex');
    const provider = { business_name: `QA Host ${unique}`, email: `qa-host-${unique}@localtour.test`, contact_phone: '0900000000' };
    const providerList = '/admin/providers';
    const providerNew = `${providerList}/new`;
    await redirectFrom(providerNew, providerNew, admin, { ...provider, approval_status: 'pending' }, 'created');
    const providerRow = (await pageText(providerList, admin)).match(/<tr>[^]*?<\/tr>/g)?.find((row) => row.includes(provider.email));
    assert.ok(providerRow, 'New provider is shown in the admin list');
    const providerEdit = providerRow.match(/\/admin\/providers\/[a-f0-9-]{36}\/edit/)?.[0];
    assert.ok(providerEdit, 'Administrator can open the new provider');
    const providerPassword = providerEdit.replace(/\/edit$/, '/password');
    const hostPassword = randomBytes(16).toString('hex');
    const hostFields = { email: provider.email, password: hostPassword, next: '/host/tours' };
    const hostLogin = '/host/login';
    let hostCookie;

    await context.test('TC-25: pending provider is blocked, approved provider can sign in, and customer role is separate', async () => {
        const loginPage = await pageText(hostLogin);
        assert.ok(!loginPage.includes('href="/host/register"'));
        const tooShort = await request(providerPassword, { cookie: admin, form: {
            password: 'QA12345', _csrf: input(await pageText(providerEdit, admin), '_csrf'),
        } });
        assert.equal(tooShort.status, 422);
        assert.match(await tooShort.text(), /Mật khẩu tối thiểu 8 ký tự/);
        await redirectFrom(providerPassword, providerEdit, admin, { password: hostPassword }, 'password_set');
        const denied = await formRequest(hostLogin, hostFields);
        assert.equal(denied.response.status, 403);
        assert.match(await denied.response.text(), /đang chờ.*duyệt/);
        const customerLogin = await formRequest(hostLogin, { ...hostFields, email: customerAccount.email, password: customerAccount.password });
        assert.equal(customerLogin.response.status, 401);
        await customerLogin.response.body?.cancel();
        assert.equal((await request('/host', { cookie: customerAccount.cookie })).status, 403);

        await redirectFrom(providerEdit, providerEdit, admin, { ...provider, approval_status: 'approved' }, 'updated');
        hostCookie = await submitAccount(hostLogin, hostFields);
        assert.match(await pageText('/host/tours', hostCookie), /Tour của tôi/);
        assert.equal((await request('/admin', { cookie: hostCookie })).status, 403);
        assert.equal((await request(`/tours/${tourId}/book`, { cookie: hostCookie })).status, 403);
        const wrong = await formRequest(hostLogin, { ...hostFields, password: 'QA-invalid-password' });
        assert.equal(wrong.response.status, 401);
        await wrong.response.body?.cancel();
        const duplicate = await request(providerNew, { cookie: admin, form: {
            ...provider, email: customerAccount.email, approval_status: 'pending', _csrf: input(await pageText(providerNew, admin), '_csrf'),
        } });
        assert.equal(duplicate.status, 409);
        await duplicate.body?.cancel();
    });

    if (hostCookie) {
        await context.test('TC-26: draft, save, submit, lock, approve, revise and archive a dedicated QA tour', async () => {
            const newTour = '/host/tours/new';
            const draft = { destination_id: 'c2000000-0000-4000-8000-000000000001', title: `QA Tour ${unique}`,
                description: `QA original ${unique}`, duration_minutes: '120', max_group_size: '8',
                language_codes: 'vi', pickup_mode: 'meeting_point', meeting_point: 'QA test meeting point' };
            const hostTour = await redirectFrom(newTour, newTour, hostCookie, draft, 'created');
            assert.match(hostTour, /^\/host\/tours\/[a-f0-9-]{36}$/);
            const appTour = hostTour.replace('/host', '');
            const adminTour = hostTour.replace('/host', '/admin');
            assert.equal((await request(appTour)).status, 404);

            const edited = { ...draft, description: `QA updated draft ${unique}` };
            await redirectFrom(`${hostTour}/edit`, `${hostTour}/edit`, hostCookie, edited, 'updated');
            await redirectFrom(`${hostTour}/submit`, hostTour, hostCookie, {}, 'submitted');
            const locked = await request(`${hostTour}/edit`, { cookie: hostCookie });
            assert.equal(locked.status, 303);
            assert.equal(new URL(locked.headers.get('location'), primary).searchParams.get('msg'), 'locked');
            await locked.body?.cancel();
            const rejectNote = `QA review ${unique}`;
            await redirectFrom(`${adminTour}/reject`, adminTour, admin, { note: rejectNote }, 'rejected');
            assert.ok((await pageText(hostTour, hostCookie)).includes(rejectNote));
            const resubmitted = { ...edited, description: `QA resubmitted ${unique}` };
            await redirectFrom(`${hostTour}/edit`, `${hostTour}/edit`, hostCookie, resubmitted, 'updated');
            await redirectFrom(`${hostTour}/submit`, hostTour, hostCookie, {}, 'submitted');
            await redirectFrom(`${adminTour}/approve`, adminTour, admin, {}, 'approved');
            assert.ok((await pageText(appTour)).includes(resubmitted.description));

            const revision = await redirectFrom(`${hostTour}/revision`, hostTour, hostCookie, {}, 'revision_started');
            assert.notEqual(revision, hostTour);
            const revised = { ...resubmitted, description: `QA published revision ${unique}` };
            await redirectFrom(`${revision}/edit`, `${revision}/edit`, hostCookie, revised, 'updated');
            await redirectFrom(`${revision}/submit`, revision, hostCookie, {}, 'submitted');
            const unchanged = await pageText(appTour);
            assert.ok(unchanged.includes(resubmitted.description) && !unchanged.includes(revised.description));
            const adminRevision = revision.replace('/host', '/admin');
            assert.ok((await pageText(adminRevision, admin)).includes(revised.description));
            assert.equal(await redirectFrom(`${adminRevision}/approve`, adminRevision, admin, {}, 'revision_applied'), adminTour);
            assert.ok((await pageText(appTour)).includes(revised.description));

            await redirectFrom(`${hostTour}/archive`, hostTour, hostCookie, {}, 'archived');
            assert.equal((await request(appTour)).status, 404);
        });

        await context.test('TC-25: ending cooperation closes the existing session and blocks another login', async () => {
            await redirectFrom(providerEdit, providerEdit, admin, { ...provider, approval_status: 'rejected' }, 'updated');
            const existingSession = await request('/host/tours', { cookie: hostCookie });
            assert.equal(existingSession.status, 303);
            const destination = new URL(existingSession.headers.get('location'), primary);
            assert.equal(destination.pathname, hostLogin);
            assert.equal(destination.searchParams.get('stopped'), '1');
            const retry = await formRequest(hostLogin, hostFields);
            assert.equal(retry.response.status, 403);
            await retry.response.body?.cancel();
        });
    }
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
        await context.test(`TC-27: provider ${index + 1} sees only the permitted booking fields and read-only controls`, async () => {
            assert.match(host.booking, /^[a-f0-9-]{36}$/);
            const [name, phone, email, voucher, paymentReference, transaction] = qaDatabase(`
                SELECT b.contact_name, b.contact_phone, b.contact_email, b.voucher_code, p.reference, p.provider_txn_id
                FROM bookings b JOIN payments p ON p.booking_id = b.id
                WHERE b.id = '${host.booking}' AND p.status = 'paid' AND DATABASE() = 'db_localtour_qa' AND @@port = 3308
            `).split('\t');
            const html = await pageText(`/host/bookings/${host.booking}`, cookie);
            const main = html.match(/<main\b[^]*?<\/main>/)?.[0];
            assert.ok(main, 'Booking detail renders a main region');
            for (const [field, value] of Object.entries({ name, phone, email, voucher })) {
                assert.ok(value && value !== 'NULL' && main.includes(value), `Permitted booking field missing: ${field}`);
            }
            assert.ok(transaction && transaction !== 'NULL', 'Fixture needs a populated payment transaction ID');
            assert.ok(!main.includes(transaction), 'Payment transaction ID appears in the provider detail');
            if (paymentReference && paymentReference !== 'NULL') {
                assert.ok(!main.includes(paymentReference), 'Payment reference appears in the provider detail');
            }
            assert.match(main, /Trang này chỉ để xem/);
            assert.ok(!/<form\b/i.test(main), 'The booking detail has no edit or payment form');
            const filtered = await pageText(`/host/bookings?tour=${host.tour}&status=completed`, cookie);
            assert.ok(filtered.includes(`/host/bookings/${host.booking}`));
            assert.ok(!filtered.includes(`/host/bookings/${other.booking}`));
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

test('TC-13/TC-23/TC-24: order expiry and administrative cancellation', async (context) => {
    const password = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    assert.ok(password);
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password, next: '/admin' });
    const candidates = await eligibleDepartures({ capacityBoundary: false });
    const departure = candidates.find(({ remaining }) => remaining >= 4);
    assert.ok(departure, 'Need a QA schedule with at least four available seats');
    const account = await customer();

    async function newOrder() {
        const result = await (await prepareBooking(account, departure, 1))();
        assert.equal(result.status, 201, result.message);
        assert.match(result.code, /^LT[A-Z0-9]+$/);
        assert.match(result.requestToken, /^[a-f0-9]{32}$/);
        const id = qaDatabase(`SELECT b.id FROM bookings b JOIN users u ON b.user_id = u.id
            WHERE b.code = '${result.code}' AND u.email LIKE 'qa-capacity-%@localtour.test'`);
        assert.match(id, /^[a-f0-9-]{36}$/);
        return { id, code: result.code, path: `/admin/bookings/${id}` };
    }

    function bookingStatus(order) {
        return qaDatabase(`SELECT status FROM bookings WHERE id = '${order.id}'`);
    }

    function seedAwaitingReconciliation(order) {
        const payment = randomUUID();
        const count = qaDatabase(`INSERT INTO payments (id, booking_id, method, amount_vnd, status, created_at, submitted_at)
            SELECT '${payment}', id, 'vietqr', total_vnd, 'awaiting_reconciliation', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
              FROM bookings WHERE id = '${order.id}' AND code = '${order.code}' AND status = 'awaiting_payment'
              AND DATABASE() = 'db_localtour_qa' AND @@port = 3308; SELECT ROW_COUNT()`);
        assert.equal(count, '1');
        return payment;
    }

    await context.test('TC-13: sweep preserves live and reconciling orders, and releases an expired hold once', async () => {
        const [unpaid, reconciling] = [await newOrder(), await newOrder()];
        const payment = seedAwaitingReconciliation(reconciling);
        const script = fileURLToPath(new URL('../../../LocalTour_Project/src/scripts/expire_holds.php', import.meta.url));
        const sweep = () => execFileSync('C:\\xampp\\php\\php.exe', [script], { encoding: 'utf8', windowsHide: true }).trim();
        const before = databaseSnapshot(departure.id);
        sweep();
        assert.equal(bookingStatus(unpaid), 'awaiting_payment');
        assert.equal(bookingStatus(reconciling), 'awaiting_payment');
        assert.deepEqual(databaseSnapshot(departure.id), before);

        assert.equal(qaDatabase(`UPDATE bookings SET hold_expires_at = DATE_SUB(NOW(), INTERVAL 1 MINUTE)
            WHERE id IN ('${unpaid.id}', '${reconciling.id}') AND status = 'awaiting_payment'
              AND DATABASE() = 'db_localtour_qa' AND @@port = 3308; SELECT ROW_COUNT()`), '2');
        const sweepReport = sweep();
        assert.match(sweepReport, /đã hủy [1-9][0-9]* đơn/);
        assert.equal(bookingStatus(unpaid), 'cancelled');
        assert.equal(bookingStatus(reconciling), 'awaiting_payment');
        assert.equal(qaDatabase(`SELECT status FROM payments WHERE id = '${payment}'`), 'awaiting_reconciliation');
        const after = databaseSnapshot(departure.id);
        assert.deepEqual(after, { remaining: before.remaining + 1, orders: before.orders, held: before.held - 1 });
        sweep();
        assert.deepEqual(databaseSnapshot(departure.id), after);
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM booking_events WHERE booking_id = '${unpaid.id}' AND action = 'hold_expired'`), '1');
        context.diagnostic(JSON.stringify({ case: 'hold-expiry', before, after, unpaid: 'cancelled', reconciling: 'awaiting_payment' }));
    });

    const unconfirmed = await newOrder();
    await context.test('TC-23: only a legacy pending booking offers confirmation of seat and price', async () => {
        const legacy = qaDatabase("SELECT id FROM bookings WHERE status = 'pending' ORDER BY id LIMIT 1");
        assert.match(legacy, /^[a-f0-9-]{36}$/);
        const confirmation = /<input\b[^>]*\bname="status"[^>]*\bvalue="awaiting_payment"/;
        assert.ok(confirmation.test(await pageText(`/admin/bookings/${legacy}`, admin)), 'Legacy booking offers seat and price confirmation');
        const bookingPage = await pageText(unconfirmed.path, admin);
        assert.ok(!confirmation.test(bookingPage), 'Immediate hold has no legacy seat and price option');
        const before = databaseSnapshot(departure.id);
        const duplicateConfirmation = await request(`${unconfirmed.path}/status`, { cookie: admin, form: {
            status: 'awaiting_payment', note: '', _csrf: input(bookingPage, '_csrf'),
        } });
        assert.equal(duplicateConfirmation.status, 409);
        await duplicateConfirmation.body?.cancel();
        assert.equal(bookingStatus(unconfirmed), 'awaiting_payment');
        assert.deepEqual(databaseSnapshot(departure.id), before);
    });

    await context.test('TC-24: cancellation requires a reason and records it before releasing an unpaid hold', async () => {
        const before = databaseSnapshot(departure.id);
        const csrf = input(await pageText(unconfirmed.path, admin), '_csrf');
        const missing = await request(`${unconfirmed.path}/status`, { cookie: admin, form: { status: 'cancelled', note: '', _csrf: csrf } });
        assert.equal(missing.status, 422);
        assert.match(await missing.text(), /hủy đơn cần nhập lý do/);
        assert.equal(bookingStatus(unconfirmed), 'awaiting_payment');
        assert.deepEqual(databaseSnapshot(departure.id), before);

        const note = 'QA cancellation of unpaid order';
        await redirectFrom(`${unconfirmed.path}/status`, unconfirmed.path, admin, { status: 'cancelled', note }, 'status');
        assert.equal(bookingStatus(unconfirmed), 'cancelled');
        assert.deepEqual(databaseSnapshot(departure.id), { remaining: before.remaining + 1, orders: before.orders, held: before.held - 1 });
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM admin_logs WHERE target_type = 'booking' AND target_id = '${unconfirmed.id}'
            AND to_status = 'cancelled' AND note = '${note}'`), '1');
    });

    await context.test('TC-24: cancelling a paid synthetic order creates exactly one refund request', async () => {
        const paid = await newOrder();
        const payment = seedAwaitingReconciliation(paid);
        await redirectFrom(`/admin/payments/${payment}/decide`, paid.path, admin, { decision: 'confirm', note: 'QA fixture receipt' }, 'payment_confirm');
        assert.equal(bookingStatus(paid), 'confirmed');
        assert.equal(qaDatabase(`SELECT status FROM payments WHERE id = '${payment}'`), 'paid');
        const before = databaseSnapshot(departure.id);
        const note = 'QA cancellation of paid order';
        await redirectFrom(`${paid.path}/status`, paid.path, admin, { status: 'cancelled', note }, 'status');
        assert.equal(bookingStatus(paid), 'cancelled');
        const summary = qaDatabase(`SELECT COUNT(*), SUM(r.status = 'requested' AND r.amount_vnd = p.amount_vnd)
            FROM refunds r JOIN payments p ON p.id = r.payment_id WHERE p.id = '${payment}'`);
        assert.equal(summary, '1\t1');
        assert.deepEqual(databaseSnapshot(departure.id), { ...before, remaining: before.remaining + 1 });
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM admin_logs WHERE target_id = '${paid.id}' AND to_status = 'cancelled' AND note = '${note}'`), '1');
        context.diagnostic(JSON.stringify({ case: 'paid-cancellation', refundRequests: 1, fullAmount: true, returnedSeats: 1 }));
    });
});
