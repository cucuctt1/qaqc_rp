# S6-05 Máy 2: thử cài đặt theo Hướng dẫn cài đặt (03/12/2026)

Người thử: Nguyễn Minh Thức. Làm đúng theo [02 – Hướng dẫn cài đặt](../../../../LocalTour_Project/docs/sprint6/02-huong-dan-cai-dat.md), từ bước lấy mã nguồn tới lịch tự hủy, ghi theo bảng B01–B19 của [biên bản S6-05](../../../../LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md). Giờ ghi theo giờ Việt Nam.

## 1. Máy và bản thử

| Mục | Giá trị |
| --- | --- |
| Máy | Laptop (MSI Thin 15 B12UC), Windows 11 Pro 24H2 (build 26100) |
| XAMPP / PHP / MariaDB | XAMPP 8.0.30 (`C:\xampp`, Apache 2.4.58 / MariaDB 10.4.32); PHP CLI/server **8.4.0** (`C:\Users\<user-1>\.config\herd-lite\bin\php.exe`, đặt qua `PHP_BIN` cho script `install_database.bat`) |
| Mã nguồn | `git clone https://github.com/kannar04/LocalTour_Project.git`, nhánh `main`, commit `c54de06`, clone lúc 22:04 ngày 03/12/2026, đặt ở `C:\xampp\htdocs\LocalTour_Project` |
| Database thử | `db_localtour_s605_m2` trên phiên bản MariaDB 10.4.32 cô lập cổng `3306` (không đụng MySQL cổng `3308` đang có sẵn trên máy) |
| Cách chạy web | Apache của XAMPP, cổng 80 (B10–B11); PHP 8.4.0 built-in server `127.0.0.1:8088` (B12–B16, đổi từ cổng 8080 vì `tomcat8` đang dùng cổng 8080) |
| Trình duyệt | Microsoft Edge 158.0.4370.45 (EdgeCore headless qua Selenium WebDriver — [verify_s605_m2_web.mjs](verify_s605_m2_web.mjs) cho B10–B16), mỗi bước có ảnh chụp |
| Khóa thanh toán | Không điền (`.env` tạo mới từ `.env.example`) |

## 2. Kết quả từng bước

| Bước | Kết quả | Quan sát | Log / ảnh |
| --- | --- | --- | --- |
| B01 | Đạt | `PHP 8.4.0 (cli) (built: Nov 21 2024 08:18:43) (NTS Visual C++ 2019 x64)` (XAMPP có PHP 8.0.30 nên dùng PHP 8.4.0 trong PATH và đặt `PHP_BIN`) | [B01](logs/B01.txt) |
| B02 | Đạt | Clone `main` commit `c54de06`; thư mục chứa trực tiếp `src`, `docs`, có `src\.env.example` | [B02](logs/B02.txt) |
| B03 | Đạt | `TCP 0.0.0.0:3306 … LISTENING` (MariaDB 10.4.32 cô lập, không đụng cổng 3308) | [B03](logs/B03.txt) |
| B04 | Đạt | `1 file(s) copied.`; `DB_DATABASE=db_localtour_s605_m2`, `DB_PORT=3306` | [B04](logs/B04.txt) |
| B05 | Đạt | `OK Database db_localtour_s605_m2: 40 bảng, 184 procedure (đủ như các file 01_schema.sql → 42_map_tours_NTK.sql).` | [B05](logs/B05.txt) |
| B06 | Đạt | `LỖI Database db_localtour_s605_m2 đã có 40 bảng và 184 procedure, không cài đè.` | [B06](logs/B06.txt) |
| B07 | Đạt | `--fresh` cài lại đủ 40 bảng, 184 procedure (gõ tên DB qua pipe) | [B07](logs/B07.txt) |
| B08 | Đạt | `OK Đã đặt mật khẩu mới cho admin@localtour.test (Quản trị viên LocalTour).` Mật khẩu đã được che (`<redacted>`) trong log | [B08](logs/B08.txt) |
| B09 | Đạt | `Kết quả: 18 OK, 2 cảnh báo, 0 lỗi.` Hai cảnh báo là VNPay và VietQR chưa có khóa (tùy chọn) | [B09](logs/B09.txt) |
| B10 | Đạt | `http://localhost/LocalTour_Project/src/public/` trả HTTP 200: “Bảng tin du lịch”, “29 tour” | [log](logs/B10_B16.txt), [ảnh](shots/B10_apache_tours.png) |
| B11 | Đạt | `…/src/.env` và `…/src/` trả HTTP 403 Forbidden, không lộ nội dung `.env` | [log](logs/B10_B16.txt), [ảnh](shots/B11_env_403.png) |
| B12 | Đạt | PHP 8.4.0 built-in server trên `127.0.0.1:8088` (vì cổng 8080 có `tomcat8`); trang chủ có “Bảng tin du lịch” và “29 tour” | [log server](logs/B12_server.txt), [ảnh](shots/B12_builtin_tours.png) |
| B13 | Đạt | Tiêu đề trang: “Hà Nội qua những món ăn phố cổ · LocalTour” | [ảnh](shots/B13_tour_detail.png) |
| B14 | Đạt | Sai mật khẩu: “Email hoặc mật khẩu không đúng.”; đúng mật khẩu: vào `/admin`, trang “Tổng quan” | [log](logs/B10_B16.txt), [sai](shots/B14_admin_wrong_password.png), [đúng](shots/B14_admin_dashboard.png) |
| B15 | Đạt | Đăng ký `s605.may2.43238@localtour.test` (“Khách Thử Máy Hai”), đặt tour 1 cho 1 người lớn (lịch `07/12/2026 17:00`). Đơn `LT511925` giữ chỗ ngay, mở `/bookings/LT511925/pay` với “Đã giữ chỗ cho đơn LT511925”; “Đơn của tôi” ghi “Chờ thanh toán” | [log](logs/B10_B16.txt), [form](shots/B15_booking_form.png), [thanh toán](shots/B15_payment_page.png), [đơn của tôi](shots/B15_my_bookings.png) |
| B16 | Đạt | Trang thanh toán hiện “VNPay đang tạm ngưng” và “VietQR đang tạm ngưng”; đơn `LT511925` có trong “Đơn đặt tour” của quản trị viên | [ảnh](shots/B16_admin_bookings.png) |
| B17 | Đạt | `SUCCESS … created`; `schtasks /Query`: `LocalTour - Tu huy don qua han … Ready`; `/delete`: `SUCCESS … deleted` | [B17](logs/B17.txt) |
| B18 | Bỏ qua | Bước tùy chọn. Không chép khóa thanh toán thử sang máy thử cài; thanh toán sandbox đã được kiểm thử trên site ngày 03/12 ([kết quả thanh toán](../2026-12-03-payment-sandbox/RESULTS.md)) | — |
| B19 | Đạt | Lỗi dòng 1 bảng “Xử lý sự cố”: chạy `check_install.php` ở thư mục gốc báo `Could not open input file: scripts\check_install.php`; `cd …\src` rồi chạy lại: `18 OK, 2 cảnh báo, 0 lỗi` | [B19](logs/B19.txt) |

## 3. Kết luận Máy 2

| Mục | Giá trị |
| --- | --- |
| Số bước Đạt / Không đạt / Bỏ qua | 18 / 0 / 1 |
| Thời gian cài (B02 tới B09) | Khoảng 1 phút (import + kiểm tra B05–B09 mất ~11 giây: 22:20:37 → 22:20:47) |
| Lỗi chưa xử lý | 0 |
| Kết luận | Cài đặt thành công |

## 4. Ghi chú cho hướng dẫn (L01, L02)

- **L01 (Bước B12 — cổng 8080 bận):** Trên Máy 2, dịch vụ `tomcat8` đang chiếm cổng `8080`. Đổi sang `php -S 127.0.0.1:8088 -t public public/router.php` thì chạy bình thường. Đề xuất ghi chú trong mục 8/12 cách đổi cổng khi `8080` bị chiếm dụng.
- **L02 (Bước B01/B05 — XAMPP PHP 8.0.30 < 8.2):** Trên Máy 2, `C:\xampp\php\php.exe` là PHP `8.0.30` nhưng máy có sẵn PHP `8.4.0` trong PATH. Đặt biến môi trường `PHP_BIN` trỏ tới PHP `8.4.0` (đúng ghi chú trong đầu file `install_database.bat`) thì cài đặt và `check_install.php` đạt `18 OK, 2 cảnh báo, 0 lỗi`.

## 5. Dọn sau khi thử

Đã dừng PHP built-in server cổng `8088` và phiên bản MariaDB `10.4.32` cô lập cổng `3306`; task tự hủy đã gỡ ở B17; đã xóa thư mục dữ liệu tạm, file mật khẩu tạm và thư mục clone thử `C:\xampp\htdocs\LocalTour_Project`. MySQL cổng `3308` gốc của máy không bị ảnh hưởng.
