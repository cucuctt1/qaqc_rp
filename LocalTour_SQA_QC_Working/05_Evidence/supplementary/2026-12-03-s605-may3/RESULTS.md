# S6-05 Máy 3: thử cài đặt theo Hướng dẫn cài đặt (03/12/2026)

Người thử: Nguyễn Tuấn Khôi. Làm đúng theo [02 – Hướng dẫn cài đặt](../../../../LocalTour_Project/docs/sprint6/02-huong-dan-cai-dat.md), từ bước lấy mã nguồn tới lịch tự hủy, ghi theo bảng B01–B19 của [biên bản S6-05](../../../../LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md). Giờ ghi theo giờ Việt Nam.

## 1. Máy và bản thử

| Mục | Giá trị |
| --- | --- |
| Máy | PC (máy bàn), Windows 10 Pro 22H2 (build 19045) |
| XAMPP / PHP / MariaDB | 8.2.12 / 8.2.12 / 10.4.32, cài ở `C:\xampp` |
| Mã nguồn | `git clone https://github.com/kannar04/LocalTour_Project.git`, nhánh `main`, commit `c54de06`, clone lúc 19:51 ngày 03/12/2026, đặt ở `C:\xampp\htdocs\LocalTour_Project` |
| Database thử | `db_localtour_s605`. Máy đã có `db_localtour` từ trước nên đổi `DB_DATABASE` trước khi cài, đúng như mục 5 của hướng dẫn; database cũ không bị đụng tới |
| Cách chạy web | Apache của XAMPP, cổng 80 (B10–B11); PHP built-in server `127.0.0.1:8080` (B12–B16) |
| Trình duyệt | Chrome 157.0.8103.81. Các bước B10–B16 chạy bằng script điều khiển Chrome ([verify_s605_b14_b16.mjs](verify_s605_b14_b16.mjs) cho B14–B16), mỗi bước có ảnh chụp |
| Khóa thanh toán | Không điền (`.env` tạo mới từ `.env.example`) |

## 2. Kết quả từng bước

| Bước | Kết quả | Quan sát | Log / ảnh |
| --- | --- | --- | --- |
| B01 | Đạt | `PHP 8.2.12 (cli) (built: Oct 24 2023 21:15:15) (ZTS Visual C++ 2019 x64)` | [B01](logs/B01.txt) |
| B02 | Đạt | Thư mục chứa trực tiếp `src`, `docs`, có `src\.env.example` | [B02](logs/B02.txt) |
| B03 | Đạt | `TCP 0.0.0.0:3306 … LISTENING` | [B03](logs/B03.txt) |
| B04 | Đạt | `1 file(s) copied.`; `DB_DATABASE=db_localtour_s605` | [B04](logs/B04.txt) |
| B05 | Đạt | `OK Database db_localtour_s605: 40 bảng, 184 procedure (đủ như các file 01_schema.sql → 42_map_tours_NTK.sql).` | [B05](logs/B05.txt) |
| B06 | Đạt | `LỖI Database db_localtour_s605 đã có 40 bảng và 184 procedure, không cài đè.` | [B06](logs/B06.txt) |
| B07 | Đạt | `--fresh` cài lại đủ 40 bảng, 184 procedure. Tên database được gõ qua pipe; khi không chạy trong cửa sổ dòng lệnh, script không hỏi lại mà xóa và cài ngay (xem mục 4) | [B07](logs/B07.txt) |
| B08 | Đạt | `OK Đã đặt mật khẩu mới cho admin@localtour.test (Quản trị viên LocalTour).` Mật khẩu không ghi vào log | [B08](logs/B08.txt) |
| B09 | Đạt | `Kết quả: 18 OK, 2 cảnh báo, 0 lỗi.` Hai cảnh báo là VNPay và VietQR chưa có khóa (tùy chọn) | [B09](logs/B09.txt) |
| B10 | Đạt | `http://localhost/LocalTour_Project/src/public/`: “Bảng tin du lịch”, “29 tour”, 29 liên kết tour | [ảnh](shots/B10_apache_tours.png) |
| B11 | Đạt | `…/src/.env` và `…/src/` trả 403 | [ảnh](shots/B11_env_403.png) |
| B12 | Đạt | `PHP 8.2.12 Development Server (http://127.0.0.1:8080) started`; trang chủ có 29 tour | [log](logs/B12_server.txt), [ảnh](shots/B12_builtin_tours.png) |
| B13 | Đạt | Tiêu đề trang: “Hà Nội qua những món ăn phố cổ” | [ảnh](shots/B13_tour_detail.png) |
| B14 | Đạt | Sai mật khẩu: “Email hoặc mật khẩu không đúng.”; đúng mật khẩu: vào `/admin`, trang “Tổng quan” | [log](logs/B14_B16.txt), [sai](shots/B14_admin_wrong_password.png), [đúng](shots/B14_admin_dashboard.png) |
| B15 | Đạt | Đăng ký khách thử, đặt tour 1 cho 1 người lớn (lịch 07/12/2026 17:00). Đơn LT879325 giữ chỗ ngay, mở `/bookings/LT879325/pay` với “Đã giữ chỗ cho đơn LT879325”; “Đơn của tôi” ghi “Chờ thanh toán” | [log](logs/B14_B16.txt), [form](shots/B15_booking_form.png), [thanh toán](shots/B15_payment_page.png), [đơn của tôi](shots/B15_my_bookings.png) |
| B16 | Đạt | Trang thanh toán hiện “VNPay đang tạm ngưng” và “VietQR đang tạm ngưng”; LT879325 có trong “Đơn đặt tour” của quản trị viên | [ảnh](shots/B16_admin_bookings.png) |
| B17 | Đạt | `SUCCESS … created`; `schtasks /Query`: `LocalTour - Tu huy don qua han … Ready`; `/delete`: `SUCCESS … deleted` | [B17](logs/B17.txt) |
| B18 | Bỏ qua | Bước tùy chọn. Không chép khóa thanh toán thử sang máy thử cài; thanh toán sandbox đã được kiểm thử trên site ngày 03/12 ([kết quả thanh toán](../2026-12-03-payment-sandbox/RESULTS.md)) | — |
| B19 | Đạt | Lỗi dòng 1 của bảng “Xử lý sự cố”: chạy `check_install.php` khi đang ở thư mục gốc báo `Could not open input file: scripts\check_install.php`; `cd /d …\src` rồi chạy lại: `18 OK, 2 cảnh báo, 0 lỗi` | [B19](logs/B19.txt) |

## 3. Kết luận Máy 3

| Mục | Giá trị |
| --- | --- |
| Số bước Đạt / Không đạt / Bỏ qua | 18 / 0 / 1 |
| Thời gian cài (B02 tới B09) | Khoảng 1 phút (19:51:25 → 19:52:09) |
| Lỗi chưa xử lý | 0 |
| Kết luận | Cài đặt thành công |

## 4. Ghi chú cho hướng dẫn

- Không cần sửa hướng dẫn cho các bước đã thử.
- `install_database.bat --fresh` chỉ hỏi lại tên database khi chạy trong cửa sổ dòng lệnh. Khi được gọi từ script hoặc có đầu vào qua pipe, script bỏ qua câu hỏi và xóa database ngay. Hướng dẫn hiện chỉ mô tả trường hợp có câu hỏi.

## 5. Dọn sau khi thử

Đã dừng built-in server, Apache và MySQL; task tự hủy đã gỡ ở B17. Database `db_localtour_s605` và thư mục `C:\xampp\htdocs\LocalTour_Project` để lại trên máy thử làm đối chứng.
