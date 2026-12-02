<#
.SYNOPSIS
  Guarded local setup / reset script for LocalTour Legacy V1.0 training environment.
.DESCRIPTION
  Refuses to operate on any database whose name does not start with 'db_localtour_legacy_' or 'db_localtour_train_'.
  Requires explicit -ConfirmReset switch for destructive re-initialization.
#>
param(
    [string]$DbHost = "127.0.0.1",
    [int]$DbPort = 3308,
    [string]$DbName = "db_localtour_legacy_train",
    [string]$DbUser = "root",
    [string]$DbPassword = $env:LOCALTOUR_TRAIN_DB_PASSWORD,
    [switch]$ConfirmReset
)

$ErrorActionPreference = "Stop"

if ($DbName -notmatch '^db_localtour_(legacy|train)_[a-z0-9_]+$') {
    throw "SAFETY BLOCK: Database name '$DbName' is not an authorized disposable training DB (must match ^db_localtour_(legacy|train)_[a-z0-9_]+$)."
}

if (-not $ConfirmReset) {
    Write-Host "DRY-RUN CHECK PASSED for isolated DB '$DbName' on ${DbHost}:${DbPort}." -ForegroundColor Green
    Write-Host "To actually write src/.env and initialize the disposable DB, re-run with -ConfirmReset."
    exit 0
}

$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$EnvPath = Join-Path $RepoRoot "src\.env"
$EnvContent = @"
APP_ENV=local
APP_DEBUG=false
APP_URL=
DB_HOST=$DbHost
DB_PORT=$DbPort
DB_DATABASE=$DbName
DB_USERNAME=$DbUser
DB_PASSWORD=$DbPassword
PAYMENT_BANK_ID=
PAYMENT_BANK_NAME=
PAYMENT_ACCOUNT_NO=
PAYMENT_ACCOUNT_NAME=
VNPAY_TMN_CODE=
VNPAY_HASH_SECRET=
VNPAY_PAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
VNPAY_RETURN_URL=
MAIL_HOST=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=
"@

Set-Content -Path $EnvPath -Value $EnvContent -Encoding UTF8
Write-Host "Wrote isolated training .env at $EnvPath (external services disabled)." -ForegroundColor Cyan

Push-Location (Join-Path $RepoRoot "src")
try {
    php scripts/install_database.php
    php scripts/check_install.php
} finally {
    Pop-Location
}
