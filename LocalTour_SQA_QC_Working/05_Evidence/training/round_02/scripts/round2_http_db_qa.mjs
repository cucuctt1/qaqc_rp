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
        ...(form && { method: 'POST', body: form instanceof FormData ? form : new URLSearchParams(form) }),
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
        '--no-defaults', '--default-character-set=utf8mb4', '--protocol=TCP', '-h', '127.0.0.1', '-P', '3309', '-u', 'root',
        '-D', 'db_localtour_recovery_r2', '-N', '-e', sql,
    ], { encoding: 'utf8', windowsHide: true }).trim();
}

function databaseSnapshot(id) {
    assert.match(id, /^[a-f0-9-]{36}$/);
    const output = qaDatabase(`SELECT remaining, (SELECT COUNT(*) FROM bookings WHERE schedule_id = schedules.id),
      (SELECT COALESCE(SUM(ticket_line.quantity), 0) FROM bookings AS booking
       JOIN booking_lines AS ticket_line ON ticket_line.booking_id = booking.id
       WHERE booking.schedule_id = schedules.id AND booking.status = 'awaiting_payment')
      FROM schedules WHERE id = '${id}' AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309`);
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

async function prepareBooking(account, schedule, people, base = primary, selection = {}) {
    const page = await request(`/tours/${selection.tour ?? tourId}/book?schedule_id=${schedule.id}`, { base, cookie: account.cookie });
    assert.equal(page.status, 200);
    const html = await page.text();
    const form = {
        _csrf: input(html, '_csrf'), request_token: input(html, 'request_token'), schedule_id: schedule.id,
        contact_name: 'QA Capacity Customer', contact_email: account.email, contact_phone: '0900000000',
        expected_total: String(selection.total ?? people * schedule.ticket.price_vnd), terms: '1',
    };
    if (selection.packageId) form.package_id = selection.packageId;
    for (const [index, extra] of (selection.extras ?? []).entries()) form[`extras[${index}]`] = extra;
    for (let index = 0; index < people; index++) {
        form[`passengers[${index}][ticket_type_id]`] = (selection.tickets?.[index] ?? schedule.ticket).ticket_type_id;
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
                WHERE b.id = '${host.booking}' AND p.status = 'paid' AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309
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
              AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309; SELECT ROW_COUNT()`);
        assert.equal(count, '1');
        return payment;
    }

    await context.test('TC-13: sweep preserves live and reconciling orders, and releases an expired hold once', async () => {
        const [unpaid, reconciling] = [await newOrder(), await newOrder()];
        const payment = seedAwaitingReconciliation(reconciling);
        const script = fileURLToPath(new URL('file:///d:/dan/qaqc/rp/localtour_project_recovery/src/scripts/expire_holds.php'));
        const sweep = () => execFileSync('php', [script], { encoding: 'utf8', windowsHide: true }).trim();
        const before = databaseSnapshot(departure.id);
        sweep();
        assert.equal(bookingStatus(unpaid), 'awaiting_payment');
        assert.equal(bookingStatus(reconciling), 'awaiting_payment');
        assert.deepEqual(databaseSnapshot(departure.id), before);

        assert.equal(qaDatabase(`UPDATE bookings SET hold_expires_at = DATE_SUB(NOW(), INTERVAL 1 MINUTE)
            WHERE id IN ('${unpaid.id}', '${reconciling.id}') AND status = 'awaiting_payment'
              AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309; SELECT ROW_COUNT()`), '2');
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

test('TC-15: public review list and score use approved reviews only', async () => {
    const existingMarker = qaDatabase(`SELECT content FROM reviews WHERE tour_id = '${tourId}'
        AND moderation_status = 'rejected' AND content LIKE 'Hidden QA review %' LIMIT 1`);
    const rejected = randomUUID();
    const marker = existingMarker || `Hidden QA review ${rejected}`;
    if (!existingMarker) {
        const inserted = qaDatabase(`INSERT INTO reviews (id, booking_id, tour_id, rating, content, moderation_status, created_at)
            SELECT '${rejected}', b.id, s.tour_id, 1, '${marker}', 'rejected', NOW()
            FROM bookings b JOIN schedules s ON s.id = b.schedule_id LEFT JOIN reviews r ON r.booking_id = b.id
            WHERE s.tour_id = '${tourId}' AND b.status = 'completed' AND r.id IS NULL
              AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309 LIMIT 1; SELECT ROW_COUNT()`);
        assert.equal(inserted, '1');
    }
    const fixture = qaDatabase(`SELECT id, moderation_status FROM reviews WHERE tour_id = '${tourId}'`).split('\n').map((row) => row.trim().split('\t'));
    const approved = fixture.filter(([, state]) => state === 'approved').map(([id]) => id);
    assert.ok(approved.length > 0 && approved.length <= 5);
    assert.ok(fixture.some(([, state]) => state === 'pending') && fixture.some(([, state]) => state === 'rejected'));
    const [count, average] = qaDatabase(`SELECT COUNT(*), ROUND(AVG(rating), 1) FROM reviews
        WHERE tour_id = '${tourId}' AND moderation_status = 'approved'`).split('\t').map(Number);
    const response = await request(`/api/tours/${tourId}`);
    assert.equal(response.status, 200);
    const { data } = await response.json();
    assert.equal(data.tour.review_count, count);
    assert.equal(Number(data.tour.rating_avg), average);
    assert.deepEqual(data.reviews.map((review) => review.review_id).sort(), approved.sort());
    const page = await pageText(`/tours/${tourId}`);
    assert.ok(!page.includes(marker), 'Rejected review stays hidden in HTML');

    const emptyTour = 'c0000000-0000-4000-8000-000000000009';
    const empty = await request(`/api/tours/${emptyTour}`);
    assert.equal(empty.status, 200);
    const noReviews = (await empty.json()).data;
    assert.equal(noReviews.tour.review_count, 0);
    assert.deepEqual(noReviews.reviews, []);
    assert.ok((await pageText(`/tours/${emptyTour}`)).includes('Chưa có đánh giá'));
});

test('TC-16: customer registration, password boundaries, login and logout session checks', async () => {
    const email = `qa-auth-${randomBytes(8).toString('hex')}@localtour.test`;
    const fields = { name: 'QA Auth Customer', email, phone: '0900000000', next: '/bookings' };
    const password = `Q${randomBytes(4).toString('hex').slice(1)}`;
    const short = password.slice(0, -1);
    const shortRegistration = await formRequest('/register', { ...fields, password: short, password_confirm: short });
    assert.equal(shortRegistration.response.status, 422);
    assert.ok((await shortRegistration.response.text()).includes('Mật khẩu tối thiểu 8 ký tự'), '7-character password is rejected');
    const signedUp = await submitAccount('/register', { ...fields, password, password_confirm: password });
    const hashCheck = qaDatabase(`SELECT (password_hash LIKE '$2y$%' AND CHAR_LENGTH(password_hash) = 60)
        FROM users WHERE email = '${email}' AND role = 'customer'`);
    assert.equal(hashCheck, '1', 'QA customer password is stored as a bcrypt hash');
    const accountPage = await pageText('/bookings', signedUp);
    assert.ok(accountPage.includes('Đơn của tôi'));
    const duplicate = await formRequest('/register', { ...fields, email: email.toUpperCase(), password, password_confirm: password });
    assert.equal(duplicate.response.status, 409);
    await duplicate.response.body?.cancel();

    const wrong = await formRequest('/login', { email, password: 'incorrect-qa-password', next: '/bookings' });
    assert.equal(wrong.response.status, 401);
    await wrong.response.body?.cancel();
    const badCsrf = await request('/login', { form: { email, password, next: '/bookings', _csrf: 'invalid' } });
    assert.equal(badCsrf.status, 403);
    await badCsrf.body?.cancel();
    const signedIn = await submitAccount('/login', { email: email.toUpperCase(), password, next: '/bookings' });
    const rejectedLogout = await request('/logout', { cookie: signedIn, form: { _csrf: 'invalid' } });
    assert.equal(rejectedLogout.status, 303);
    await rejectedLogout.body?.cancel();
    const beforeLogout = await pageText('/bookings', signedIn);
    const logout = await request('/logout', { cookie: signedIn, form: { _csrf: input(beforeLogout, '_csrf') } });
    assert.equal(logout.status, 303);
    await logout.body?.cancel();
    const afterLogout = await request('/bookings', { cookie: signedIn });
    assert.equal(afterLogout.status, 303);
    assert.equal(new URL(afterLogout.headers.get('location'), primary).pathname, '/login');
    await afterLogout.body?.cancel();
});

test('TC-29: admin settings validate boundaries, update booking rules and preserve audit history', async (context) => {
    const password = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    assert.ok(password);
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password, next: '/admin' });
    const settingsPath = '/admin/settings';
    const original = Object.fromEntries(qaDatabase(`SELECT name, value FROM settings
        WHERE name IN ('commission_percent','hold_minutes','booking_cutoff_minutes','vietqr_cutoff_hours')`).split('\n').map((row) => row.trim().split('\t')));
    assert.equal(Object.keys(original).length, 4);
    assert.ok(Object.values(original).every((value) => /^\d+(\.\d+)?$/.test(value)));
    const changed = { commission_percent: '12,5', hold_minutes: '5', booking_cutoff_minutes: '0', vietqr_cutoff_hours: '168' };
    const adminId = qaDatabase("SELECT id FROM users WHERE email = 'admin@localtour.test' AND role = 'admin'");
    assert.match(adminId, /^[a-f0-9-]{36}$/);
    const auditCount = () => Number(qaDatabase("SELECT COUNT(*) FROM admin_logs WHERE target_type = 'setting' AND action = 'setting_update'"));
    const before = auditCount();
    const csrf = input(await pageText(settingsPath, admin), '_csrf');
    const invalid = await request(settingsPath, { cookie: admin, form: {
        commission_percent: '100,01', hold_minutes: '4', booking_cutoff_minutes: '1441', vietqr_cutoff_hours: '169', _csrf: csrf,
    } });
    assert.equal(invalid.status, 422);
    await invalid.body?.cancel();
    assert.equal(auditCount(), before);

    const [startLocal, endLocal] = qaDatabase(`SELECT DATE_FORMAT(NOW() + INTERVAL 30 MINUTE, '%Y-%m-%dT%H:%i'),
        DATE_FORMAT(NOW() + INTERVAL 90 MINUTE, '%Y-%m-%dT%H:%i')`).split('\t');
    assert.ok([startLocal, endLocal].every((time) => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(time)));
    const schedulePath = `/admin/tours/${tourId}/schedules`;
    const scheduleForm = { starts_at: startLocal, ends_at: endLocal, capacity: '7', adult_price: '671234', child_price: '' };
    await redirectFrom(schedulePath, schedulePath, admin, scheduleForm, 'created');
    const nearDeparture = qaDatabase(`SELECT id FROM schedules WHERE tour_id = '${tourId}'
        AND starts_at = '${startLocal.replace('T', ' ')}:00' AND capacity = 7 AND status = 'open'`);
    assert.match(nearDeparture, /^[a-f0-9-]{36}$/);
    const availabilityPath = `/api/schedules/${nearDeparture}/availability?people=1`;
    const bookable = async () => {
        const response = await request(availabilityPath);
        assert.equal(response.status, 200);
        return (await response.json()).data.bookable;
    };

    try {
        const availableBefore = qaDatabase(`SELECT starts_at > NOW() + INTERVAL ${Number(original.booking_cutoff_minutes)} MINUTE
            FROM schedules WHERE id = '${nearDeparture}'`) === '1';
        assert.equal(await bookable(), availableBefore, 'Near-term availability follows the original cutoff');
        await redirectFrom(settingsPath, settingsPath, admin, changed, 'saved');
        assert.equal(await bookable(), true, 'A zero-minute cutoff opens the near-term departure');
        const updates = Object.entries(changed).filter(([key, value]) => Number(original[key]) !== Number(value.replace(',', '.'))).length;
        assert.equal(auditCount(), before + updates);
        const metadata = qaDatabase(`SELECT COUNT(*) FROM settings WHERE updated_by = '${adminId}' AND updated_at IS NOT NULL
            AND name IN ('commission_percent','hold_minutes','booking_cutoff_minutes','vietqr_cutoff_hours')`);
        assert.ok(Number(metadata) >= updates);

        const [departure] = await eligibleDepartures({ capacityBoundary: false });
        assert.ok(departure, 'Need a usable QA departure');
        const account = await customer();
        const booking = await (await prepareBooking(account, departure, 1))();
        assert.equal(booking.status, 201, booking.message);
        assert.match(booking.code, /^LT[A-Z0-9]+$/);
        const [hold, commission] = qaDatabase(`SELECT TIMESTAMPDIFF(MINUTE, created_at, hold_expires_at), commission_rate
            FROM bookings WHERE code = '${booking.code}'`).split('\t').map(Number);
        assert.equal(hold, 5);
        assert.equal(commission, 12.5);
        const [start, deadline, cutoff, open] = qaDatabase(`SET @qa_user = (SELECT user_id FROM bookings WHERE code = '${booking.code}');
            CALL NTK_sp_booking_payment_options(@qa_user, '${booking.code}')`).split('\t');
        assert.ok(start && deadline);
        assert.equal(cutoff, '168');
        const expectedOpen = qaDatabase(`SELECT (s.starts_at >= NOW() + INTERVAL 168 HOUR)
            FROM bookings b JOIN schedules s ON s.id = b.schedule_id WHERE b.code = '${booking.code}'`);
        assert.equal(open, expectedOpen);
        for (const settingChange of ["SET value = 'qa-invalid'", "SET name = 'qa_hidden_vietqr_cutoff_hours'"]) {
            const [, , defaultCutoff] = qaDatabase(`START TRANSACTION;
                UPDATE settings ${settingChange} WHERE name = 'vietqr_cutoff_hours' AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309;
                SET @qa_user = (SELECT user_id FROM bookings WHERE code = '${booking.code}');
                CALL NTK_sp_booking_payment_options(@qa_user, '${booking.code}'); ROLLBACK`).split('\t');
            assert.equal(defaultCutoff, '24', 'VietQR cutoff defaults to 24 hours with an invalid or missing setting');
        }
        const bookingId = qaDatabase(`SELECT id FROM bookings WHERE code = '${booking.code}'`);
        assert.match(bookingId, /^[a-f0-9-]{36}$/);
        await redirectFrom(`/admin/bookings/${bookingId}/status`, `/admin/bookings/${bookingId}`, admin,
            { status: 'cancelled', note: 'Restore QA seat after settings test' }, 'status');
        context.diagnostic(JSON.stringify({ settingsUpdated: updates, holdMinutes: hold, commissionPercent: commission, vietqrCutoffHours: Number(cutoff) }));
    } finally {
        const page = await pageText(settingsPath, admin);
        const restore = await request(settingsPath, { cookie: admin, form: { ...original, _csrf: input(page, '_csrf') } });
        assert.equal(restore.status, 303, 'Restore QA settings after test');
        await restore.body?.cancel();
        const restored = Object.fromEntries(qaDatabase(`SELECT name, value FROM settings
            WHERE name IN ('commission_percent','hold_minutes','booking_cutoff_minutes','vietqr_cutoff_hours')`).split('\n').map((row) => row.trim().split('\t')));
        for (const [key, value] of Object.entries(original)) {
            assert.equal(Number(restored[key]), Number(value), `${key} restored`);
        }
        const editSchedule = `/admin/schedules/${nearDeparture}/edit`;
        await redirectFrom(editSchedule, editSchedule, admin, { ...scheduleForm, status: 'cancelled' }, 'updated');
    }
});

async function jsonStatus(route, status, options) {
    const response = await request(route, options);
    assert.equal(response.status, status, route);
    return response.json();
}

async function expectRedirect(response, path, key, value) {
    assert.equal(response.status, 303);
    const destination = new URL(response.headers.get('location'), primary);
    assert.equal(destination.origin, primary);
    assert.equal(destination.pathname, path);
    if (key) assert.equal(destination.searchParams.get(key), value);
    await response.body?.cancel();
}

test('Batch TC-31/32/34/35: likes, personal saves and comment moderation', async (context) => {
    const password = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password, next: '/admin' });
    const first = await customer();
    const second = await customer();
    const page = `/tours/${tourId}`;
    const csrf = async (cookie) => input(await pageText('/bookings', cookie), '_csrf');
    const firstCsrf = await csrf(first.cookie);
    const secondCsrf = await csrf(second.cookie);
    const adminCsrf = input(await pageText('/admin/comments', admin), '_csrf');

    await context.test('TC-31: setting the same like twice is idempotent and count resets after removal', async () => {
        const endpoint = `/api${page}/like`;
        const { data } = await jsonStatus(`/api/social/tours?ids=${tourId}`, 200);
        const count = data.tours[tourId].like_count;
        const like = (liked) => jsonStatus(endpoint, 200, { cookie: first.cookie, form: { liked, _csrf: firstCsrf } });
        await jsonStatus(endpoint, 401, { form: { liked: '1' } });
        await jsonStatus(endpoint, 403, { cookie: admin, form: { liked: '1', _csrf: adminCsrf } });
        const added = await like('1');
        const repeated = await like('1');
        assert.equal(added.data.like_count, count + 1);
        assert.equal(repeated.data.like_count, count + 1);
        const removed = await like('0');
        assert.equal(removed.data.like_count, count);
        assert.equal(removed.data.liked, false);
    });

    await context.test('TC-32: saved tours are visible only in the owner list and can be removed', async () => {
        const endpoint = `/api${page}/save`;
        const save = (saved) => jsonStatus(endpoint, 200, { cookie: first.cookie, form: { saved, _csrf: firstCsrf } });
        assert.equal((await save('1')).data.saved, true);
        assert.ok((await pageText('/tour-da-luu', first.cookie)).includes(page));
        assert.ok(!(await pageText('/tour-da-luu', second.cookie)).includes(page));
        assert.equal((await save('0')).data.saved, false);
        assert.ok(!(await pageText('/tour-da-luu', first.cookie)).includes(page));
        await expectRedirect(await request('/tour-da-luu'), '/login');
    });

    const comments = `/api${page}/comments`;
    const publicCount = async () => (await jsonStatus(comments, 200)).data.total;
    const post = (content, status, actor = first) => jsonStatus(comments, status, { cookie: actor.cookie,
        form: { content, _csrf: actor === first ? firstCsrf : secondCsrf } });
    const remove = (id, actor, status) => jsonStatus(`/api/comments/${id}/delete`, status, { cookie: actor.cookie,
        form: { _csrf: actor === first ? firstCsrf : secondCsrf } });
    const commentId = (payload) => payload.data.comment.id ?? payload.data.comment.comment_id;

    await context.test('TC-34: comment length, rate limit, ownership and totals', async () => {
        const count = await publicCount();
        await post('', 422);
        await post('x'.repeat(1001), 422);
        const records = [];
        for (const text of ['a', 'x'.repeat(1000), 'QA cap 3', 'QA cap 4', 'QA cap 5']) {
            const id = commentId(await post(text, 201));
            assert.match(id, /^[a-f0-9-]{36}$/);
            records.push(id);
        }
        await post('QA attempt 6', 429);
        assert.equal(await publicCount(), count + 5);
        await remove(records[0], second, 404);
        assert.equal(await publicCount(), count + 5);
        for (const id of records) await remove(id, first, 200);
        assert.equal(await publicCount(), count);
    });

    await context.test('TC-35: admin hide/show requires a reason and updates public count and audit', async () => {
        const count = await publicCount();
        const created = commentId(await post('QA moderation fixture', 201, second));
        assert.match(created, /^[a-f0-9-]{36}$/);
        const base = `/admin/comments/${created}`;
        const decision = (action, reason, cookie = admin, token = adminCsrf) => request(`${base}/${action}`, { cookie,
            form: { reason, back: '/admin/comments', _csrf: token } });
        await expectRedirect(await decision('hide', ''), '/admin/comments', 'err', 'reason_required');
        assert.equal(await publicCount(), count + 1);
        const denied = await decision('hide', 'QA policy', second.cookie, secondCsrf);
        assert.equal(denied.status, 403);
        await denied.body?.cancel();
        await expectRedirect(await decision('hide', 'QA policy'), '/admin/comments', 'msg', 'hidden');
        assert.equal(await publicCount(), count);
        await expectRedirect(await decision('show', ''), '/admin/comments', 'msg', 'shown');
        assert.equal(await publicCount(), count + 1);
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM admin_logs WHERE target_id = '${created}' AND action IN ('comment_hide','comment_show')`), '2');
        await remove(created, second, 200);
    });
});

test('Batch TC-36/37: customer rating and administrator moderation lifecycle', async (context) => {
    const password = process.env.LOCALTOUR_QA_ADMIN_PASSWORD;
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password, next: '/admin' });
    const first = await customer();
    const other = await customer();
    async function orderFixture(status) {
        const id = randomUUID();
        const code = `LT${100000 + randomBytes(3).readUIntBE(0, 3) % 900000}`;
        assert.match(first.email, /^qa-capacity-[a-f0-9]{16}@localtour\.test$/);
        const count = qaDatabase(`INSERT INTO bookings (id, user_id, schedule_id, code, contact_name, contact_email, contact_phone,
            status, total_vnd, policy_version, created_at)
            SELECT '${id}', u.id, b.schedule_id, '${code}', 'QA Review Customer', u.email, '0900000000', '${status}', b.total_vnd, b.policy_version, NOW()
            FROM bookings b JOIN schedules s ON s.id = b.schedule_id JOIN users u ON u.email = '${first.email}'
            WHERE s.tour_id = '${tourId}' AND b.status = 'completed' AND s.ends_at < NOW()
              AND DATABASE() = 'db_localtour_recovery_r2' AND @@port = 3309 LIMIT 1; SELECT ROW_COUNT()`);
        assert.equal(count, '1');
        return { id, code, path: `/bookings/${code}` };
    }
    const complete = await orderFixture('completed');
    const pending = await orderFixture('pending');
    const firstCsrf = input(await pageText(complete.path, first.cookie), '_csrf');
    const otherCsrf = input(await pageText('/bookings', other.cookie), '_csrf');
    const adminPath = '/admin/reviews';
    const adminCsrf = input(await pageText(adminPath, admin), '_csrf');
    const submit = (order, rating, content, cookie = first.cookie, token = firstCsrf) => request(`${order.path}/review`, {
        cookie, form: { rating, content, _csrf: token },
    });
    const reviewRow = () => qaDatabase(`SELECT id, moderation_status, rating, CHAR_LENGTH(content) FROM reviews
        WHERE booking_id = '${complete.id}'`).split('\t');
    const publicData = async () => (await jsonStatus(`/api/tours/${tourId}`, 200)).data;
    const count = (await publicData()).tour.review_count;
    const text = 'QA reviewed trip lifecycle';

    await context.test('TC-36: validates boundaries and eligibility, and edits one pending review', async () => {
        for (const [rating, length] of [['0', 10], ['6', 10], ['4', 9], ['4', 1001]]) {
            await expectRedirect(await submit(complete, rating, 'x'.repeat(length)), complete.path);
            assert.ok((await pageText(complete.path, first.cookie)).includes('Vui lòng kiểm tra lại đánh giá'));
            assert.equal(reviewRow()[0], '');
        }
        await expectRedirect(await submit(pending, '4', text), pending.path);
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM reviews WHERE booking_id = '${pending.id}'`), '0');
        await expectRedirect(await submit(complete, '4', text, other.cookie, otherCsrf), complete.path);
        assert.equal((await request(complete.path, { cookie: other.cookie })).status, 404);
        assert.equal(reviewRow()[0], '');

        await expectRedirect(await submit(complete, '1', 'a'.repeat(10)), complete.path);
        const initial = reviewRow();
        assert.match(initial[0], /^[a-f0-9-]{36}$/);
        assert.deepEqual(initial.slice(1), ['pending', '1', '10']);
        await expectRedirect(await submit(complete, '5', 'b'.repeat(1000)), complete.path);
        assert.deepEqual(reviewRow(), [initial[0], 'pending', '5', '1000']);
        assert.equal((await publicData()).tour.review_count, count);
    });

    await context.test('TC-37: rejects with a reason, requires resubmission, approves and removes', async () => {
        const [id] = reviewRow();
        assert.match(id, /^[a-f0-9-]{36}$/);
        const decision = (action, note = '') => request(`${adminPath}/${id}/${action}`, { cookie: admin, form: { note, _csrf: adminCsrf } });
        await expectRedirect(await decision('reject'), adminPath, 'err', 'note_required');
        await expectRedirect(await decision('reject', 'QA review needs clarity'), adminPath, 'msg', 'rejected');
        assert.equal(reviewRow()[1], 'rejected');
        await expectRedirect(await decision('approve'), adminPath, 'err', 'handled');
        await expectRedirect(await submit(complete, '5', text), complete.path);
        assert.deepEqual(reviewRow(), [id, 'pending', '5', String(text.length)]);
        await expectRedirect(await decision('approve'), adminPath, 'msg', 'approved');
        assert.equal(reviewRow()[1], 'approved');
        const afterApproval = await publicData();
        assert.equal(afterApproval.tour.review_count, count + 1);
        assert.ok(afterApproval.reviews.some((review) => review.review_id === id && review.content === text));
        await expectRedirect(await submit(complete, '1', 'Cannot change published review'), complete.path);
        assert.deepEqual(reviewRow(), [id, 'approved', '5', String(text.length)]);
        await expectRedirect(await decision('reject'), adminPath, 'err', 'note_required');
        await expectRedirect(await decision('reject', 'QA removal after approval'), adminPath, 'msg', 'rejected');
        assert.equal((await publicData()).tour.review_count, count);
        assert.ok(!(await publicData()).reviews.some((review) => review.review_id === id));
        assert.equal((await request(adminPath, { cookie: first.cookie })).status, 403);
    });
});

test('Batch TC-01/02/30/39: public catalog, tour detail, advanced filters and help pages', async (context) => {
    const { data } = await jsonStatus('/api/tours', 200);
    const lookup = Object.fromEntries(data.tours.map((tour) => [tour.tour_id, tour]));
    await context.test('TC-01: public catalog matches eligible tour records and their summaries', async () => {
        const expected = qaDatabase(`SELECT t.id FROM tours t JOIN providers p ON p.id = t.provider_id JOIN users u ON u.id = p.user_id
            WHERE t.approval_status = 'approved' AND t.revision_of IS NULL AND p.approval_status = 'approved' AND u.status = 'active'`).split(/\r?\n/);
        assert.deepEqual(Object.keys(lookup).sort(), expected.sort());
        assert.equal(data.total, expected.length);
        assert.ok(data.tours.every((tour) => tour.title && tour.duration_text && tour.url));
        assert.ok((await pageText('/tours')).includes('id="feed-title"'));
    });

    await context.test('TC-02: detail matches the selected tour and omits unavailable optional data', async () => {
        const first = (await jsonStatus(`/api/tours/${tourId}`, 200)).data;
        assert.equal(first.tour.tour_id, tourId);
        assert.equal(first.tour.title, lookup[tourId].title);
        for (const field of ['schedules', 'tickets', 'itinerary', 'extras', 'reviews', 'gallery']) {
            assert.ok(Array.isArray(first[field]) && first[field].length > 0, field);
        }
        assert.ok(first.policy);
        assert.deepEqual(first.packages, []);
        const empty = (await jsonStatus('/api/tours/c0000000-0000-4000-8000-000000000009', 200)).data;
        assert.equal(empty.tour.review_count, 0);
        assert.deepEqual(empty.reviews, []);
        assert.ok((await pageText(`/tours/${tourId}`)).includes(first.tour.title));
        await jsonStatus('/api/tours/c0000000-0000-4000-8000-000000000010', 404);
    });

    await context.test('TC-30: date, price, duration and language filters apply and invalid ranges are rejected', async () => {
        const first = lookup[tourId];
        const date = first.next_starts_at?.slice(0, 10);
        assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
        const day = (await jsonStatus(`/api/tours?date=${date}`, 200)).data.tours;
        assert.ok(day.some((tour) => tour.tour_id === tourId));
        const bounds = (await jsonStatus('/api/tours?price_min=0&price_max=100000000', 200)).data.tours;
        assert.ok(bounds.some((tour) => tour.tour_id === tourId));
        const options = new URLSearchParams({ destination_id: first.destination_id, price_min: '0', price_max: '100000000', language: 'vi', duration: 'short' });
        const combined = (await jsonStatus(`/api/tours?${options}`, 200)).data.tours;
        assert.ok(combined.length > 0);
        assert.ok(combined.every((tour) => tour.destination_id === first.destination_id && tour.from_price_vnd <= 100000000));
        await jsonStatus('/api/tours?price_min=100&price_max=50', 422);
        await jsonStatus('/api/tours?price_max=100000001', 422);
        assert.equal((await jsonStatus('/api/tours', 200)).data.total, data.total);
    });

    await context.test('TC-39: help and terms are public and render the operating information', async () => {
        const help = await pageText('/tro-giup');
        const terms = await pageText('/dieu-khoan');
        assert.ok(help.includes('Trợ giúp') && help.includes('Đặt tour và giữ chỗ'));
        assert.ok(terms.includes('Điều khoản sử dụng'));
        assert.ok(!help.includes('Sắp có') && !terms.includes('Sắp có'));
        assert.ok((await pageText('/tours')).includes('js-menu-toggle'));
    });
});

test('Batch TC-17/18/19/20: admin dashboard totals and date filters reconcile to MariaDB', async (context) => {
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password: process.env.LOCALTOUR_QA_ADMIN_PASSWORD, next: '/admin' });
    const [from, to] = qaDatabase("SELECT DATE_FORMAT(NOW() - INTERVAL 1 YEAR, '%Y-%m-%d'), DATE_FORMAT(NOW(), '%Y-%m-%d')").split('\t');
    assert.ok([from, to].every((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)));
    const number = (value) => Number(value).toLocaleString('de-DE');
    const sections = async (period) => pageText(`/admin?period=${period}&from=${from}&to=${to}`, admin);
    const page = await sections('day');
    const table = (html, name) => html.match(new RegExp(`aria-labelledby="${name}"[^>]*>[^]*?</section>`))?.[0] ?? '';
    const numbers = (line) => [...line.matchAll(/<td\b[^>]*>(?:<strong>)?([\d.]+)(?:đ)?(?:<\/strong>)?<\/td>/g)].map((x) => x[1]);
    const tile = (name) => page.split(`<h2 class="lt-tile__label">${name}</h2>`)[1]?.split('</article>')[0] ?? '';
    await context.test('TC-17: customer total and active/locked counts exclude non-customers', () => {
        const [total, active, locked] = qaDatabase("SELECT COUNT(*),SUM(status='active'),SUM(status='locked') FROM users WHERE role='customer'").split('\t').map(number);
        const customerTile = tile('Tài khoản khách hàng');
        assert.ok(customerTile.includes(`>${total}</p>`) && customerTile.includes(`${active} đang hoạt động`) && customerTile.includes(`${locked} bị khóa`));
    });
    await context.test('TC-18: tour counts by state match eligible main/revision counts', () => {
        const [total, pending, approved, rejected] = qaDatabase(`SELECT SUM(revision_of IS NULL), SUM(approval_status='pending'),
            SUM(revision_of IS NULL AND approval_status='approved'), SUM(revision_of IS NULL AND approval_status='rejected') FROM tours`).split('\t').map(number);
        const tourTile = tile('Tour');
        assert.ok(tourTile.includes(`>${total}</p>`) && tourTile.includes(`${pending} chờ duyệt`) && tourTile.includes(`${approved} đã duyệt`) && tourTile.includes(`${rejected} bị từ chối`));
    });
    await context.test('TC-19: all six order statuses and date-filtered day/month/year totals match', async () => {
        const actual = qaDatabase('SELECT status,COUNT(*) FROM bookings GROUP BY status').split(/\r?\n/).map((row) => row.split('\t'));
        const expected = Object.fromEntries(actual);
        const stateRows = table(page, 'stats-status-title').match(/<tr>[^]*?<\/tr>/g) ?? [];
        for (const state of ['pending', 'awaiting_payment', 'confirmed', 'rejected', 'cancelled', 'completed']) {
            const line = stateRows.find((row) => row.includes(`status=${state}"`));
            assert.ok(line && numbers(line)[0] === number(expected[state] ?? 0), state);
        }
        const total = qaDatabase(`SELECT COUNT(*) FROM bookings WHERE created_at >= '${from}' AND created_at < '${to}' + INTERVAL 1 DAY`);
        for (const period of ['day', 'month', 'year']) {
            const html = period === 'day' ? page : await sections(period);
            assert.ok(table(html, 'stats-time-title').includes(`Tổng ${number(total)} đơn`), period);
        }
    });
    await context.test('TC-20: revenue is paid gross less completed refunds grouped by payment day', () => {
        const [count, gross, refunds, net] = qaDatabase(`SELECT COUNT(*),SUM(p.amount_vnd),COALESCE(SUM(r.refund),0),SUM(p.amount_vnd)-COALESCE(SUM(r.refund),0)
            FROM payments p LEFT JOIN (SELECT payment_id,SUM(amount_vnd) refund FROM refunds WHERE status='completed' GROUP BY payment_id) r ON r.payment_id=p.id
            WHERE p.status='paid' AND p.paid_at >= '${from}' AND p.paid_at < '${to}' + INTERVAL 1 DAY`).split('\t').map(number);
        const footer = table(page, 'stats-revenue-title').match(/<tfoot>[^]*?<\/tfoot>/)?.[0] ?? '';
        assert.ok(footer.includes(`>${count}</td>`) && footer.includes(`>${gross}đ</td>`) && footer.includes(`${refunds}đ</td>`) && footer.includes(`>${net}đ</strong>`));
    });
});

test('Batch TC-07/21/31/32/46/47: admin content and source metadata, owner rules and saved archived tours', async (context) => {
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password: process.env.LOCALTOUR_QA_ADMIN_PASSWORD, next: '/admin' });
    const { provider, email } = hosts[0];
    const hostPassword = randomBytes(16).toString('hex');
    await redirectFrom(`/admin/providers/${provider}/password`, `/admin/providers/${provider}/edit`, admin, { password: hostPassword }, 'password_set');
    const host = await submitAccount('/host/login', { email, password: hostPassword, next: '/host/tours' });
    const unique = randomBytes(6).toString('hex');
    const baseFields = { provider_id: provider, destination_id: 'c2000000-0000-4000-8000-000000000001',
        title: `QA editorial ${unique}`, description: `QA editor original ${unique}`, duration_minutes: '120', max_group_size: '8',
        language_codes: 'vi', pickup_mode: 'meeting_point', meeting_point: 'QA meeting point', verification_status: 'unverified' };
    const newPath = '/admin/tours/new';
    const unchanged = qaDatabase(`SELECT title, description FROM tours WHERE id = '${tourId}'`);
    const invalid = await request(newPath, { cookie: admin, form: { ...baseFields, title: '', duration_minutes: '14',
        _csrf: input(await pageText(newPath, admin), '_csrf') } });
    assert.equal(invalid.status, 422);
    await invalid.body?.cancel();
    const target = await redirectFrom(newPath, newPath, admin, baseFields, 'created');
    assert.match(target, /^\/admin\/tours\/[a-f0-9-]{36}$/);
    const id = target.split('/').at(-1);
    const publicRoute = `/tours/${id}`;
    const edit = `${target}/edit`;

    await context.test('TC-07/46: admin edit validates the source and only a verified tour receives a verification date', async () => {
        assert.equal(qaDatabase(`SELECT verification_status, verified_at IS NULL FROM tours WHERE id='${id}'`), 'unverified\t1');
        const bad = await request(edit, { cookie: admin, form: { ...baseFields, verification_status: 'verified', source_url: 'invalid-url',
            _csrf: input(await pageText(edit, admin), '_csrf') } });
        assert.equal(bad.status, 422);
        await bad.body?.cancel();
        await redirectFrom(edit, edit, admin, { ...baseFields, verification_status: 'verified', source_url: 'https://example.test/qa-tour' }, 'updated');
        assert.equal(qaDatabase(`SELECT verification_status, source_url, verified_at IS NOT NULL FROM tours WHERE id='${id}'`), 'verified\thttps://example.test/qa-tour\t1');
    });

    await context.test('TC-21/47: only admin may approve, then a content edit affects only the target public tour', async () => {
        const customerAccount = await customer();
        const token = input(await pageText('/bookings', customerAccount.cookie), '_csrf');
        const restricted = await request(`${target}/approve`, { cookie: customerAccount.cookie, form: { _csrf: token } });
        assert.equal(restricted.status, 403);
        await restricted.body?.cancel();
        const noReason = await request(`${target}/reject`, { cookie: admin, form: { note: '', _csrf: input(await pageText(target, admin), '_csrf') } });
        assert.equal(noReason.status, 422);
        await noReason.body?.cancel();
        assert.equal((await request(publicRoute)).status, 404);
        await redirectFrom(`${target}/approve`, target, admin, {}, 'approved');
        const publicDescription = `QA editor updated ${unique}`;
        await redirectFrom(edit, edit, admin, { ...baseFields, description: publicDescription,
            verification_status: 'verified', source_url: 'https://example.test/qa-tour' }, 'updated');
        assert.ok((await pageText(publicRoute)).includes(publicDescription));
        assert.equal(qaDatabase(`SELECT title, description FROM tours WHERE id='${tourId}'`), unchanged);
    });

    await context.test('TC-31/32: provider cannot like and a saved tour remains removable after it is archived', async () => {
        const account = await customer();
        const token = input(await pageText('/bookings', account.cookie), '_csrf');
        const hostPath = `/host/tours/${id}`;
        const hostToken = input(await pageText(hostPath, host), '_csrf');
        await jsonStatus(`/api${publicRoute}/like`, 403, { cookie: host, form: { liked: '1', _csrf: hostToken } });
        const save = (saved) => jsonStatus(`/api${publicRoute}/save`, 200, { cookie: account.cookie, form: { saved, _csrf: token } });
        await save('1');
        assert.ok((await pageText('/tour-da-luu', account.cookie)).includes(baseFields.title));
        await redirectFrom(`${hostPath}/archive`, hostPath, host, {}, 'archived');
        assert.equal((await request(publicRoute)).status, 404);
        await jsonStatus(`/api${publicRoute}/like`, 404, { cookie: account.cookie, form: { liked: '1', _csrf: token } });
        const archived = await pageText('/tour-da-luu', account.cookie);
        assert.ok(archived.includes(baseFields.title) && archived.includes('không còn hiển thị'));
        await save('0');
        assert.ok(!(await pageText('/tour-da-luu', account.cookie)).includes(baseFields.title));
    });
});

test('Batch TC-38: profile atomicity, avatar upload and password change', async () => {
    const account = await customer();
    const other = await customer();
    const path = '/tai-khoan';
    await expectRedirect(await request(path), '/login');
    const csrf = async () => input(await pageText(path, account.cookie), '_csrf');
    const original = qaDatabase(`SELECT name, phone, citizen_id FROM users WHERE email='${account.email}'`);
    const profile = { name: 'QA Updated Profile', phone: '0900000000', citizen_id: '012345678901',
        date_of_birth: '2000-05-20', gender: '', address: 'QA sample address' };
    const rejected = await request(`${path}/profile`, { cookie: account.cookie, form: {
        ...profile, name: 'Q', citizen_id: '123', _csrf: await csrf(),
    } });
    assert.equal(rejected.status, 422);
    await rejected.body?.cancel();
    assert.equal(qaDatabase(`SELECT name, phone, citizen_id FROM users WHERE email='${account.email}'`), original);
    await redirectFrom(`${path}/profile`, path, account.cookie, profile, 'profile');
    assert.ok((await pageText(path, account.cookie)).includes(profile.citizen_id));
    assert.ok(!(await pageText(path, other.cookie)).includes(profile.citizen_id));

    const upload = async (file, filename) => {
        const body = new FormData();
        body.append('_csrf', await csrf());
        body.append('avatar', file, filename);
        return request(`${path}/avatar`, { cookie: account.cookie, form: body });
    };
    const fake = await upload(new Blob(['QA text, not an image'], { type: 'image/jpeg' }), 'fixture.jpg');
    assert.equal(fake.status, 422);
    await fake.body?.cancel();
    const picture = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAf0lEQVR4nNXOMREAIBDAsFI1SGRGOSJ+4BoFWftcyiRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4iRO4vwdmHrqAAGiLLXSzAAAAABJRU5ErkJggg==', 'base64');
    const tooLarge = await upload(new Blob([picture, Buffer.alloc(2 * 1024 * 1024)], { type: 'image/png' }), 'large-fixture.png');
    assert.ok([413, 422].includes(tooLarge.status));
    await tooLarge.body?.cancel();
    await expectRedirect(await upload(new Blob([picture], { type: 'image/png' }), 'fixture.png'), path, 'msg', 'avatar');
    assert.equal(qaDatabase(`SELECT (avatar_url IS NOT NULL) FROM users WHERE email='${account.email}'`), '1');
    await redirectFrom(`${path}/avatar/delete`, path, account.cookie, {}, 'avatar_removed');
    assert.equal(qaDatabase(`SELECT (avatar_url IS NULL) FROM users WHERE email='${account.email}'`), '1');

    const password = randomBytes(16).toString('hex');
    await redirectFrom(`${path}/password`, path, account.cookie, {
        current_password: account.password, password, password_confirm: password,
    }, 'password');
    const failedLogin = await formRequest('/login', { email: account.email, password: account.password, next: path });
    assert.equal(failedLogin.response.status, 401);
    await failedLogin.response.body?.cancel();
    const signedIn = await submitAccount('/login', { email: account.email, password, next: path });
    assert.ok((await pageText(path, signedIn)).includes(profile.name));
});

test('Batch TC-05/06/09/12/14: group and package prices, local payment decisions and customer change requests', async (context) => {
    const admin = await submitAccount('/admin/login', { email: 'admin@localtour.test', password: process.env.LOCALTOUR_QA_ADMIN_PASSWORD, next: '/admin' });
    const account = await customer();
    const status = (id) => qaDatabase(`SELECT status FROM bookings WHERE id='${id}'`);
    const asOrder = (result) => {
        assert.equal(result.status, 201, result.message);
        assert.match(result.code, /^LT\d{6}$/);
        const id = qaDatabase(`SELECT id FROM bookings WHERE code='${result.code}'`);
        assert.match(id, /^[a-f0-9-]{36}$/);
        return { id, code: result.code, path: `/admin/bookings/${id}` };
    };
    const cancel = (order) => redirectFrom(`${order.path}/status`, order.path, admin, { status: 'cancelled', note: 'QA fixture cleanup' }, 'status');

    await context.test('TC-05: one adult, one child, a per-group surcharge and a per-person add-on', async () => {
        const { data } = await jsonStatus(`/api/tours/${tourId}`, 200);
        const slot = data.schedules.find((item) => item.remaining >= 2 && data.tickets.some((ticket) => ticket.schedule_id === item.schedule_id && ticket.name === 'child'));
        assert.ok(slot);
        const adult = data.tickets.find((ticket) => ticket.schedule_id === slot.schedule_id && ticket.name === 'adult');
        const child = data.tickets.find((ticket) => ticket.schedule_id === slot.schedule_id && ticket.name === 'child');
        const group = data.extras.find((extra) => extra.kind === 'surcharge' && extra.price_unit === 'nhóm');
        const person = data.extras.find((extra) => extra.kind === 'optional' && extra.price_unit === 'người');
        assert.ok(adult && child && group && person && group.conditions && data.policy);
        const total = adult.price_vnd + child.price_vnd + group.price_vnd + 2 * person.price_vnd;
        const order = asOrder(await (await prepareBooking(account, { id: slot.schedule_id, ticket: adult }, 2, primary, {
            tickets: [adult, child], extras: [group.extra_id, person.extra_id], total,
        }))());
        assert.equal(qaDatabase(`SELECT total_vnd FROM bookings WHERE id='${order.id}'`), String(total));
        assert.equal(qaDatabase(`SELECT GROUP_CONCAT(quantity ORDER BY quantity) FROM booking_extras WHERE booking_id='${order.id}'`), '1,2');
        assert.ok((await pageText(`/tours/${tourId}`)).includes(group.conditions));
        await cancel(order);
    });

    const packagedTour = 'c0000000-0000-4000-8000-000000000003';
    const { data: packageDetail } = await jsonStatus(`/api/tours/${packagedTour}`, 200);
    const viable = packageDetail.schedules.filter((schedule) => schedule.remaining >= 1);
    assert.ok(viable.length >= 2);
    const [from, to] = viable;
    const ticket = packageDetail.tickets.find((item) => item.schedule_id === from.schedule_id && item.name === 'adult');
    const chosen = packageDetail.packages.find((item) => item.adult !== ticket.price_vnd) ?? packageDetail.packages[0];
    const order = asOrder(await (await prepareBooking(account, { id: from.schedule_id, ticket }, 1, primary, {
        tour: packagedTour, packageId: chosen.id, total: chosen.adult,
    }))());

    await context.test('TC-06: packaged order starts awaiting payment with the offered price and hold', () => {
        const result = qaDatabase(`SELECT status, package_id, total_vnd, TIMESTAMPDIFF(MINUTE,created_at,hold_expires_at)
            FROM bookings WHERE id='${order.id}'`);
        assert.equal(result, `awaiting_payment\t${chosen.id}\t${chosen.adult}\t30`);
    });

    const payment = randomUUID();
    await context.test('TC-09/12: refusing unpaid confirmation and recording one reconciled fixture payment', async () => {
        const missing = await request(`${order.path}/status`, { cookie: admin, form: { status: 'confirmed', note: '',
            _csrf: input(await pageText(order.path, admin), '_csrf') } });
        assert.equal(missing.status, 409);
        await missing.body?.cancel();
        assert.equal(status(order.id), 'awaiting_payment');
        assert.equal(qaDatabase(`INSERT INTO payments(id, booking_id, method, amount_vnd, status, created_at, submitted_at)
            SELECT '${payment}', id, 'vietqr', total_vnd, 'awaiting_reconciliation', NOW(), NOW() FROM bookings
            WHERE id='${order.id}' AND DATABASE()='db_localtour_recovery_r2' AND @@port=3309; SELECT ROW_COUNT()`), '1');
        assert.equal(status(order.id), 'awaiting_payment');
        const decision = `/admin/payments/${payment}/decide`;
        await redirectFrom(decision, order.path, admin, { decision: 'confirm', note: 'QA receipt fixture' }, 'payment_confirm');
        assert.equal(qaDatabase(`SELECT status, voucher_code IS NOT NULL FROM bookings WHERE id='${order.id}'`), 'confirmed\t1');
        const repeated = await request(decision, { cookie: admin, form: { decision: 'confirm', note: 'QA duplicate decision',
            _csrf: input(await pageText(order.path, admin), '_csrf') } });
        assert.equal(repeated.status, 303);
        assert.ok(new URL(repeated.headers.get('location'), primary).searchParams.has('err'));
        await repeated.body?.cancel();
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM payments WHERE booking_id='${order.id}' AND status='paid'`), '1');
    });

    await context.test('TC-14: customer change date and cancel with a recorded admin decision', async () => {
        assert.equal(status(order.id), 'confirmed');
        const path = `/bookings/${order.code}/change`;
        const requestRow = (type) => qaDatabase(`SELECT id FROM booking_change_requests WHERE booking_id='${order.id}' AND type='${type}' ORDER BY created_at DESC LIMIT 1`);
        const decide = async (type, note) => {
            const requestId = requestRow(type);
            assert.match(requestId, /^[a-f0-9-]{36}$/);
            const desk = `/admin/change-requests/${requestId}`;
            await redirectFrom(`${desk}/decide`, desk, admin, { decision: 'approved', note }, 'approved');
            assert.equal(qaDatabase(`SELECT status FROM booking_change_requests WHERE id='${requestId}'`), 'approved');
        };
        const invalid = await request(path, { cookie: account.cookie, form: { type: 'change_date', schedule_id: to.schedule_id,
            reason: '', _csrf: input(await pageText(path, account.cookie), '_csrf') } });
        assert.equal(invalid.status, 422);
        await invalid.body?.cancel();
        await redirectFrom(path, path, account.cookie, { type: 'change_date', schedule_id: to.schedule_id, reason: 'QA move to another departure' }, 'sent');
        await decide('change_date', 'QA approved new date');
        assert.equal(qaDatabase(`SELECT schedule_id FROM bookings WHERE id='${order.id}'`), to.schedule_id);
        await redirectFrom(path, path, account.cookie, { type: 'cancel', reason: 'QA cancel after date change' }, 'sent');
        await decide('cancel', 'QA approved cancellation');
        assert.equal(status(order.id), 'cancelled');
        assert.equal(qaDatabase(`SELECT COUNT(*) FROM refunds WHERE payment_id='${payment}' AND status='requested'`), '1');
    });
});
