#!/bin/sh
# Replay VNPay's own signed Return URL fields for one TxnRef to the IPN endpoint (the full query never leaves the server).
ref="$1"
q=$(grep -h "GET /payments/vnpay/return?" ~/admin/logs/http/2026/http-2026-12-03.log | grep "vnp_TxnRef=$ref&" | tail -1 | sed -E 's#.*GET /payments/vnpay/return\?([^ ]+) HTTP.*#\1#')
[ -n "$q" ] || { echo "no return line for $ref"; exit 1; }
echo "replay 1 (VNPay-signed fields): $(curl -s "https://localtour.alwaysdata.net/payments/vnpay/ipn?$q")"
echo "replay 2 (same again):          $(curl -s "https://localtour.alwaysdata.net/payments/vnpay/ipn?$q")"
bad=$(printf '%s' "$q" | sed -E 's/vnp_Amount=[0-9]+/vnp_Amount=100/')
echo "amount changed, not re-signed:  $(curl -s "https://localtour.alwaysdata.net/payments/vnpay/ipn?$bad")"
