<?php
// Read-only QA state for the live payment run. Lives in ~/qa_tmp (outside the web root), removed after the run.
//   php qa_state.php tours                 -> open departures with seats, cheapest ticket
//   php qa_state.php order LT123456 [...]  -> order, payments, events, logs, refunds (no secrets, no contact data)
declare(strict_types=1);

$src = getenv('HOME') . '/localtour/src';
require $src . '/core/Env.php';
\Core\Env::load($src . '/.env');
$c = require $src . '/config/database.php';
$pdo = new PDO(sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $c['host'], $c['port'], $c['database']),
    $c['username'], $c['password'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$pdo->exec("SET time_zone = '+07:00'");

function rows(PDO $pdo, string $sql, array $args = []): array
{
    $st = $pdo->prepare($sql);
    $st->execute($args);
    return $st->fetchAll();
}

function show(string $title, array $rows): void
{
    echo "## $title (" . count($rows) . ")\n";
    foreach ($rows as $r) {
        echo '  ' . implode(' | ', array_map(fn($k, $v) => "$k=" . ($v ?? 'NULL'), array_keys($r), $r)) . "\n";
    }
}

$cmd = $argv[1] ?? '';
echo '# now ' . $pdo->query('SELECT NOW()')->fetchColumn() . "\n";
if ($cmd === 'tours') {
    show('open departures', rows($pdo, "SELECT LEFT(t.id,8) tour, LEFT(t.title,40) title, s.id schedule_id, s.starts_at, s.remaining,
        (SELECT MIN(tt.price_vnd) FROM ticket_types tt WHERE tt.schedule_id=s.id) min_price
        FROM schedules s JOIN tours t ON t.id=s.tour_id
        WHERE s.status='open' AND s.starts_at > NOW() + INTERVAL 3 DAY AND s.remaining >= 5
          AND t.approval_status='approved' AND t.revision_of IS NULL
        ORDER BY min_price, s.starts_at LIMIT 12"));
    exit;
}
if ($cmd === 'order') {
    foreach (array_slice($argv, 2) as $code) {
        if (!preg_match('/^LT\d{6}$/', $code)) { echo "skip $code\n"; continue; }
        echo "\n=== $code\n";
        $b = rows($pdo, 'SELECT id, code, status, total_vnd, hold_expires_at, voucher_code, voucher_issued_at, created_at
                         FROM bookings WHERE code=?', [$code]);
        show('booking', array_map(fn($r) => array_diff_key($r, ['id' => 1]), $b));
        if (!$b) continue;
        $id = $b[0]['id'];
        show('payments', rows($pdo, 'SELECT reference, method, amount_vnd, status, response_code, provider_txn_id, bank_code,
                created_at, paid_at, LEFT(note,80) note FROM payments WHERE booking_id=? ORDER BY created_at, reference', [$id]));
        show('payment_events', rows($pdo, 'SELECT pe.provider_event_id, pe.result_code, pe.verified, pe.received_at
                FROM payment_events pe JOIN payments p ON p.id=pe.payment_id WHERE p.booking_id=? ORDER BY pe.received_at', [$id]));
        show('booking_events', rows($pdo, 'SELECT created_at, actor, action, from_status, to_status, LEFT(note,90) note
                FROM booking_events WHERE booking_id=? ORDER BY created_at, action', [$id]));
        show('admin_logs', rows($pdo, 'SELECT created_at, action, from_status, to_status, LEFT(note,90) note
                FROM admin_logs WHERE target_id=? ORDER BY created_at, action', [$id]));
        show('refunds', rows($pdo, 'SELECT r.amount_vnd, r.status, r.requested_at, LEFT(r.reason,90) reason
                FROM refunds r JOIN payments p ON p.id=r.payment_id WHERE p.booking_id=? ORDER BY r.requested_at', [$id]));
    }
    exit;
}
fwrite(STDERR, "usage: tours | order LT......\n");
exit(2);
