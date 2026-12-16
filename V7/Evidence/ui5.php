<?php
namespace App\Controllers {
final class AccountEmailController {
 public static function viewData($account) {
  return ['state'=>['verified_at'=>null,'verify_expires_at'=>null,'change_email'=>null,'wait_seconds'=>0],'panel'=>'change','errors'=>[],'new_email'=>'','success'=>'','has_password'=>true];
 }
}
}
namespace {
require 'src/core/bootstrap.php';
function check5($ok,$name) {if(!$ok)throw new Exception($name); }
try{
foreach ([['local','127.0.0.1','off',true],['local','::1','off',true],['local','127.0.0.1','on',true],['local','192.0.2.1','off',true],['production','127.0.0.1','off',true],['production','192.0.2.1','on',true]] as [$env,$addr,$ssl,$expected]){
 putenv("APP_ENV=$env");
 $_SERVER['HTTPS']=$ssl;
 $_SERVER['REMOTE_ADDR']=$addr;
 \Core\Auth::start();
 $c=session_get_cookie_params();
 check5($c['secure']===$expected && $c['httponly'] && $c['samesite']==='Lax',"cookie $env $addr $ssl");
 session_destroy();
}
\Core\Auth::start();
$account=['avatar_url'=>null,'name'=>'QA','has_password'=>true,'email'=>'qa@example.invalid'];
$old=$errors=$pageStyles=$pageScripts=[];
$success='';$title='QA';$genders=['a'=>'A'];$birthMin='1900-01-01';$birthMax='2008-01-01';$minAge=18;$addressMaxLength=255;$avatarMaxBytes=1048576;$avatarMinSide=64;$avatarMaxSide=2048;
ob_start();
require 'src/app/views/account/settings.php';
$html=ob_get_clean();
$dom=new DOMDocument();
@$dom->loadHTML($html);
$xp=new DOMXPath($dom);
$ids=[];
foreach($xp->query('//*[@id]') as $el){$id=$el->getAttribute('id');check5(!isset($ids[$id]),"duplicate $id");$ids[$id]=true;}
foreach(['username','name','phone','citizen_id','date_of_birth','gender','address'] as $n){
 $nodes=$xp->query("//*[@name='$n']");
 check5($nodes->length===($n==='username'?2:1),"count $n");
 foreach($nodes as $el){$id=$el->getAttribute('id');check5($id && $xp->query("//label[@for='$id']")->length===1,"label $n");}
}
$notices=[];$requested=true;
foreach([2,3] as $num){
 $headers=[];$cells=[];
 for($i=0;$i<$num;$i++){
  $headers[]=['id'=>(string)$i,'title'=>'T'.$i,'url'=>'/tours','provider'=>'QA','category'=>'Local','image'=>'','image_alt'=>'','destination'=>'A'];
  $cells[]=['lines'=>['A'],'missing'=>false];
 }
 $rows=[['group'=>'QA','rows'=>[['label'=>'Test','cells'=>$cells]]]];
 ob_start();require 'src/app/views/tours/compare.php';$view=ob_get_clean();
 @$dom->loadHTML($view);$xp=new DOMXPath($dom);
 check5($xp->query('//section[@class="lt-cmp-scroll" and @tabindex="0"]/table')->length===1,'keyboard scroll');
 check5($xp->query('//td[contains(@class,"lt-cmp-cell--empty") and not(@aria-hidden)]')->length===3-$num,'placeholder');
}
session_destroy();
echo "PASS Tour comparison 2 and 3 tours, keyboard scroll container and empty cells\n";
echo "PASS Cookie flags in 6 configurations (PHP session, simulated request)\nPASS Rendered profile fields and two username labels, unique IDs (email state stub)\n";
}catch(\Throwable $e){while(ob_get_level())ob_end_clean();fwrite(STDERR,$e->getMessage().' '.$e->getLine());exit(1);}
}
