<?php
use App\Services\VnpayGateway as Pay;
use App\Services\VietQr as QR;
use Core\Router;
require 'src/core/bootstrap.php';
$bad=0;
function verify4($n,$ok,$desc){
 global $bad;
 printf("%s TC-%03d %s\n",$ok?'PASS':'FAIL',$n,$desc);if(!$ok)$bad++;
}
$v=['vnpay_tmn_code'=>'QA','vnpay_hash_secret'=>'synthetic-only','vnpay_pay_url'=>'https://example.test/pay'];
$ok=Pay::enabled($v);
foreach(array_keys($v) as $key) $ok=$ok && !Pay::enabled(array_replace($v,[$key=>'']));
verify4(50,$ok,'VNPay complete vs empty fields');
$url=Pay::paymentUrl($v,['reference'=>'Test','amount_vnd'=>123456,'booking_code'=>'QA','expires_at'=>'2026-12-17 10:05:00'],'https://example.test','127.0.0.1',new DateTimeImmutable('2026-12-17 10:00:00'));
parse_str(parse_url($url,PHP_URL_QUERY),$p);
verify4(51,Pay::verify($v,$p)&&$p['vnp_Amount']==='12345600','VNPay roundtrip');
verify4(52,$p['vnp_ExpireDate']==='20261217100500','hold deadline');
$ok=true;
foreach(['vnp_Amount','vnp_TmnCode','vnp_SecureHash'] as $k)$ok=$ok&&!Pay::verify($v,array_replace($p,[$k=>'']));
verify4(53,$ok,'reject changed or missing fields');
verify4(54,str_contains(Pay::message('24'),'hủy') && str_contains(Pay::message('999'),'không thành công'),'message fallback');
$q=['bank_id'=>'TEST','account_no'=>'00001234','account_name'=>'Demo'];
verify4(55,QR::enabled($q)&&!QR::enabled(['bank_id'=>'']+$q)&&!QR::enabled(['account_no'=>'1']+$q),'VietQR fields');
parse_str(parse_url(QR::imageUrl($q,98000,'QA 1'),PHP_URL_QUERY),$fields);
verify4(56,$fields['amount']==='98000'&&$fields['addInfo']==='QA 1'&&$fields['accountName']==='Demo','VietQR amount and reference');
verify4(57,e('<&>')==='&lt;&amp;&gt;'&&e(null)==='','text encoding');
verify4(58,safe_next_path('https://example.test')==='/tours'&&safe_next_path('/home')==='/home','local paths');
verify4(59,str_contains(format_vnd(123456),'123.456')&&format_duration(90)==='1 giờ 30 phút'&&format_rating(4.5)==='4,5'&&format_rating(null)===null,'price duration rating null');
verify4(60,count(cancellation_policy_lines(null,0))===1&&str_contains(cancellation_policy_lines(null,50)[0],'50%')&&str_contains(cancellation_policy_lines(24,30)[0],'24')&&str_contains(cancellation_policy_lines(0,0)[0],'đến'),'policy boundaries');
verify4(61,customer_booking_status('awaiting_payment',true)[0]==='awaiting_reconciliation'&&customer_booking_status('awaiting_payment',false)[0]==='awaiting_payment','reconciliation state');
$ok=false;try{Core\Database::call('invalid name');}catch(InvalidArgumentException $ex){$ok=true;}
verify4(62,$ok,'invalid procedure name');
verify4(63,Router::pathFromUri('/api/tours?q=test')==='/api/tours'&&Router::isApiPath('/api/tours')&&!Router::isApiPath('/tours'),'routing');
$file=tempnam(sys_get_temp_dir(),'env');
try{file_put_contents($file,"# test\nV4_FIXTURE=\"sample value\"\n");Core\Env::load($file);verify4(64,Core\Env::get('V4_FIXTURE')==='sample value','temporary env');}finally{unlink($file);}
if ($bad) exit(1);

