<?php
$output=$argv[2];
register_shutdown_function(function() use ($output) {
 $hits=phpdbg_end_oplog();
 $lines=phpdbg_get_executable();
 file_put_contents($output,json_encode([$hits,$lines],JSON_THROW_ON_ERROR));
});
phpdbg_start_oplog();
require $argv[1];
