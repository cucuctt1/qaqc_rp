# BIÊN BẢN RÀ SOÁT MÃ NGUỒN & CƠ SỞ DỮ LIỆU BỔ SUNG (2026-12-02)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Bảo mật.** Rà soát tĩnh ghi nhận 78/78 POST có CSRF, không phát hiện SQL trực tiếp hoặc bí mật hardcode trong phạm vi rà soát. Chưa có kiểm thử xâm nhập động toàn diện.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62.

**RCA-02 • DEF-16.** Đã xác minh bản sửa đồng bộ múi giờ PHP và MariaDB tại b2547cd. CAPA-02 đã khắc phục, còn cần theo dõi hiệu lực phòng ngừa qua nhiều lần triển khai.  
Nguồn trong gói LocalTour V7, Bảng 5.8, tr. 67 và tr. 68.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

---


- **Phạm vi kiểm tra:** `d:\dan\qaqc\rp\LocalTour_Project\src` (baseline `c3859d5`, nhánh QA `cd46c1f`)
- **Đợt kiểm chứng:** Rà soát kỹ thuật bổ sung ngày 02/12/2026. Hồ sơ lượt chạy chưa có xác nhận của người trực tiếp thực hiện.
- **Phụ trách xác nhận:** Nguyễn Tuấn Khôi rà kết quả kiểm tra mã nguồn. Nguyễn Minh Thức đối chiếu phần lược đồ và ràng buộc cơ sở dữ liệu.
- **Công cụ:** PHP 8.4.0 CLI (`php -l`), `tests/automated/run.php`

## Kết quả xác minh trực tiếp
1. **Cú pháp PHP (`php -l`):** `182/182` tệp `.php` trong `src/` đạt **0 lỗi cú pháp**.
2. **Kiến trúc truy cập dữ liệu:** `0` câu lệnh SQL trực tiếp (`SELECT/INSERT/UPDATE/DELETE`) trong `src/app/controllers`, `src/app/models`, `src/app/services`. Mọi truy vấn đi qua `Core\Database::call()` với regex whitelist `/^(NTK|LTP|NMT)_sp_[a-z0-9_]+$/` và `PDO::ATTR_EMULATE_PREPARES => false`.
3. **Bảo vệ CSRF & Session:** `78/78` route web `POST` gọi `Auth::verifyCsrf()` hoặc `AdminController::csrfValid()` (ngoại lệ hợp lệ duy nhất là `/payments/momo/ipn` xác thực HMAC từ máy chủ cổng thanh toán). Cookie phiên cấu hình `httponly=true`, `samesite=Lax`, `use_strict_mode=1`, `session_regenerate_id(true)` khi đăng nhập/đổi mật khẩu.
4. **Chữ ký VNPay & XSS/Open Redirect:** `VnpayGateway::verify()` dùng `hash_equals` trên HMAC-SHA512 và kiểm tra khớp `vnp_TmnCode`, chặn tham số dạng mảng; `e()` dùng `ENT_QUOTES | ENT_SUBSTITUTE`; `safe_next_path()` chặn `//`, `https://`, `\` và ký tự điều khiển.
5. **Cơ sở dữ liệu:** 42 script đánh số (`01`–`42`) định nghĩa chính xác **40 bảng** và **184 stored procedure**, khớp 100% `src/database/README.md`. Kết nối PDO đặt `SET time_zone = '+07:00'` (đã khắc phục `DEF-16`).
6. **Quét bí mật:** `0` khóa riêng tư hay chuỗi bí mật hardcode trong `src/`.
