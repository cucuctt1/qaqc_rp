# HƯỚNG DẪN DỰNG VÀ CHẠY BẢN RECOVERY (BUILD AND RUN INSTRUCTIONS) — DEVELOPER REPAIR RUN 1

Tài liệu này cung cấp đầy đủ thông tin để Bộ phận QA/QC tái lập chính xác bản dựng đã nộp của **Developer Repair Run 1** và thực hiện kiểm thử xác minh độc lập (Round 2 Verification).

---

## 1. Thông tin bản dựng (Build Identity)

| Thuộc tính | Giá trị |
|---|---|
| **Thư mục ứng dụng Recovery** | `D:\dan\qaqc\rp\localtour_project_recovery` |
| **Nhánh Git** | `legacy-v1.0` (đã gỡ remote `origin` để ngăn push nhầm) |
| **Commit bắt đầu (Baseline)** | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` (tag `recovery-baseline`) |
| **Commit nộp kiểm thử (Submitted)** | `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` (tag `recovery-run-01`) |
| **Thay đổi lược đồ CSDL / Stored Procedure** | **Không có** (giữ nguyên toàn bộ 42 tệp SQL trong `src/database/`) |

## 2. Yêu cầu môi trường

- **Hệ điều hành:** Windows 11 Pro (x86_64)
- **PHP:** PHP 8.2+ (đã kiểm thử với PHP `8.4.0 CLI` tại `C:\Users\Minht\.config\herd-lite\bin\php.exe`, bật sẵn `pdo_mysql`, `mbstring`, `gd`)
- **Cơ sở dữ liệu:** MariaDB `10.4.32` (XAMPP tại `C:\xampp\mysql\bin\mysqld.exe` & `mysql.exe`)
- **Công cụ kiểm thử hỗ trợ:** Node.js `v22.11.0`, Postman CLI `1.96.0`, Selenium WebDriver `4.51.0` (Chrome Headless), Apache JMeter `5.6.3` (`D:\apache-jmeter-5.6.3\bin\jmeter.bat`)

## 3. Khởi tạo Cơ sở dữ liệu cách ly (Disposable DB)

> **Lưu ý an toàn:** Không dùng cổng `3308` của máy chủ. Sử dụng phiên bản MariaDB cách ly (ví dụ cổng `3309` của QA hoặc `3310` của Dev).

```powershell
# 1. Khởi tạo thư mục dữ liệu cách ly (nếu chưa có)
$datadir = "$env:TEMP\mariadb_localtour_qa_r2"
New-Item -ItemType Directory -Path $datadir -Force | Out-Null
& "C:\xampp\mysql\bin\mysql_install_db.exe" --datadir="$datadir" --port=3310

# 2. Khởi chạy MariaDB cách ly trên 127.0.0.1:3310
Start-Process "C:\xampp\mysql\bin\mysqld.exe" -ArgumentList "--defaults-file=$datadir\my.ini","--port=3310","--bind-address=127.0.0.1" -WindowStyle Hidden

# 3. Tạo CSDL và nạp lần lượt 42 tệp SQL (01_*.sql -> 42_*.sql)
$mysql = "C:\xampp\mysql\bin\mysql.exe"
& $mysql -h 127.0.0.1 -P 3310 -u root -e "DROP DATABASE IF EXISTS db_localtour_recovery_r1; CREATE DATABASE db_localtour_recovery_r1 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

Get-ChildItem "D:\dan\qaqc\rp\localtour_project_recovery\src\database" -Filter "*.sql" |
  Where-Object { $_.Name -match '^\d{2}_' } | Sort-Object Name | ForEach-Object {
    $sql = [regex]::Replace((Get-Content $_.FullName -Raw -Encoding UTF8), '(?im)^\s*(CREATE\s+DATABASE|USE)\s+`?db_localtour`?.*;\s*$', '')
    $tmp = [System.IO.Path]::GetTempFileName()
    [System.IO.File]::WriteAllText($tmp, $sql, (New-Object System.Text.UTF8Encoding($false)))
    cmd /c "`"$mysql`" -h 127.0.0.1 -P 3310 -u root --default-character-set=utf8mb4 db_localtour_recovery_r1 < `"$tmp`""
    Remove-Item $tmp -Force
  }
```

Xác minh sau khi nạp: `40` bảng, `184` stored procedures, `32` tour (`29` tour công khai đã duyệt).

## 4. Cấu hình & Khởi chạy ứng dụng

Không cần tạo tệp `.env` trong kho Git; truyền biến môi trường trực tiếp cho phiên PHP:

```powershell
$env:APP_ENV="local"
$env:APP_DEBUG="false"
$env:DB_HOST="127.0.0.1"
$env:DB_PORT="3310"
$env:DB_DATABASE="db_localtour_recovery_r1"
$env:DB_USERNAME="root"
$env:DB_PASSWORD=""

# Khởi chạy worker chính trên http://127.0.0.1:8091
php -S 127.0.0.1:8091 -t "D:\dan\qaqc\rp\localtour_project_recovery\src\public" "D:\dan\qaqc\rp\localtour_project_recovery\src\public\router.php"
```

(Nếu cần kiểm thử tranh chấp chỗ đồng thời, mở thêm worker thứ 2 trên cổng `127.0.0.1:8092` trỏ cùng CSDL.)

## 5. Tài khoản kiểm thử tổng hợp (Synthetic Test Accounts)

Dữ liệu mẫu mặc định trong `02_seed.sql` để `password_hash = NULL` (không đăng nhập được nếu chưa đặt mật khẩu cục bộ). Để đăng nhập trong môi trường cách ly:
- **Khách hàng:** đăng ký mới qua `/register` hoặc đặt mật khẩu tổng hợp trên CSDL cách ly cho `quoc.huy@localtour.test` (vai trò `customer`).
- **Quản trị viên:** đặt mật khẩu tổng hợp trên CSDL cách ly cho `admin@localtour.test` (vai trò `admin`) bằng `php -r "echo password_hash('<mật_khẩu_thử>', PASSWORD_BCRYPT);"` rồi `UPDATE users SET password_hash=..., email_verified_at=NOW() WHERE email='admin@localtour.test';`.

## 6. Đặt lại trạng thái (Reset)

- **Đặt lại CSDL:** chạy lại bước 3 (`DROP DATABASE` + nạp 42 tệp SQL).
- **Kiểm tra trạng thái mã nguồn:** `git -C "D:\dan\qaqc\rp\localtour_project_recovery" checkout recovery-run-01` và `git status` phải sạch.

## 7. Giới hạn môi trường đã biết

- VNPay sandbox, VietQR ngân hàng thật, SMTP, Google OAuth và reCAPTCHA tắt có chủ đích (các biến cấu hình để trống).
- SonarQube Server cục bộ (`D:\sonarqube-26.11.0.134175`) chưa được khởi chạy.
- Microsoft Edge WebDriver headless bị lỗi môi trường `SessionNotCreatedError`; sử dụng Chrome Headless cho Selenium.
