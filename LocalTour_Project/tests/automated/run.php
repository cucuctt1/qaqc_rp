<?php

declare(strict_types=1);

use App\Models\TourListModel;
use App\Services\VietQr;
use App\Services\VnpayGateway;
use Core\Database;

require dirname(__DIR__, 2) . '/src/core/bootstrap.php';

$vnpay = [
    'vnpay_tmn_code' => 'QAFIXTURE',
    'vnpay_hash_secret' => 'synthetic-test-fixture',
    'vnpay_pay_url' => 'https://example.test/pay',
];
$vietQr = ['bank_id' => 'TEST', 'account_no' => '00001234', 'account_name' => 'QA Fixture'];
$zone = new DateTimeZone('Asia/Ho_Chi_Minh');
$paymentUrl = VnpayGateway::paymentUrl(
    $vnpay,
    ['reference' => 'QA-1', 'amount_vnd' => 123456, 'booking_code' => 'QA-2', 'expires_at' => '2026-12-02 10:05:00'],
    'http://localhost/return',
    '127.0.0.1',
    new DateTimeImmutable('2026-12-02 10:00:00', $zone)
);
parse_str((string) parse_url($paymentUrl, PHP_URL_QUERY), $paymentFields);
parse_str((string) parse_url(VietQr::imageUrl($vietQr, 123456, 'QA 1'), PHP_URL_QUERY), $qrFields);

$tests = [
    'VNPay enables complete configuration' => fn () => VnpayGateway::enabled($vnpay),
    'VNPay disables missing configuration' => fn () => !VnpayGateway::enabled(array_replace($vnpay, ['vnpay_hash_secret' => ''])),
    'VNPay produces a verifiable payment URL' => fn () => VnpayGateway::verify($vnpay, $paymentFields),
    'VNPay uses minor units and respects the hold deadline' => fn () => $paymentFields['vnp_Amount'] === '12345600'
        && $paymentFields['vnp_ExpireDate'] === '20261202100500',
    'VietQR enables a valid account' => fn () => VietQr::enabled($vietQr),
    'VietQR disables an empty account' => fn () => !VietQr::enabled(array_replace($vietQr, ['account_no' => ''])),
    'VietQR encodes amount and reference' => fn () => $qrFields['amount'] === '123456' && $qrFields['addInfo'] === 'QA 1',
    'Formatting preserves the configured amount' => fn () => str_contains(format_vnd(123456), '123.456'),
];

$withDb = in_array('--db', $argv, true);
if ($withDb) {
    if (Core\Env::get('DB_HOST') !== '127.0.0.1' || Core\Env::get('DB_DATABASE') !== 'db_localtour_qa') {
        fwrite(STDERR, "Database integration requires the local db_localtour_qa environment\n");
        exit(1);
    }
    $tests['QA database connection and schema'] = static function (): bool {
        $connection = Database::connection();
        return $connection->query('SELECT DATABASE()')->fetchColumn() === 'db_localtour_qa'
            && (int) $connection->query('SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE()')->fetchColumn() === 40;
    };
    $tests['QA catalog stored procedures return seeded rows'] = static function (): bool {
        $model = new TourListModel();
        return count($model->destinations()) >= 10 && count($model->categories()) === 5;
    };
}

$failed = 0;
printf("PHP %s | %s\n", PHP_VERSION, date(DATE_ATOM));
foreach ($tests as $name => $test) {
    try {
        if (!$test()) {
            throw new RuntimeException('Expectation was not met');
        }
        echo "PASS $name\n";
    } catch (Throwable $error) {
        ++$failed;
        printf("FAIL %s: %s\n", $name, $error->getMessage());
    }
}
if (!$withDb) {
    echo "SKIP database integration (rerun with --db on the local QA database)\n";
}
printf("%d pass, %d fail\n", count($tests) - $failed, $failed);
exit($failed === 0 ? 0 : 1);
