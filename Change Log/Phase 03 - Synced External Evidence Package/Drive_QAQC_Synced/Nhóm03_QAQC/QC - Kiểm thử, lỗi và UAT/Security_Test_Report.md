# BÁO CÁO KIỂM THỬ BẢO MẬT (SECURITY TEST REPORT — BỔ SUNG 2026-12-02)

- **Phiên bản kiểm tra:** `LocalTour_Project` nhánh `qa/sqa-qc-completion` @ `cd46c1f` (mã ứng dụng giống hệt `main` @ `c3859d5`).
- **Phương pháp:** Kiểm tra tĩnh tự động + Kiểm thử đơn vị bảo mật (`tests/automated/run.php`) + Đối chiếu kết quả kiểm thử phân quyền lịch sử (Sprint 4–5 & PCG UAT).

| Hạng mục bảo mật | Phương pháp kiểm chứng | Kết quả thực tế | Giới hạn |
| --- | --- | --- | --- |
| SQL Injection | Static scan + Unit test `Core\Database::call()` | **Đạt:** 0 SQL trực tiếp trong `src/app/`; whitelist regex chặn mọi chuỗi tiêm (`; DROP TABLE`). | Chưa chạy dynamic sqlmap trên HTTP. |
| CSRF | Static scan 79 POST routes + đọc `Core\Auth` | **Đạt:** 78/78 web POST routes kiểm tra CSRF (`hash_equals`); 1 webhook `/payments/momo/ipn` dùng HMAC. | Chưa gửi request HTTP động (chờ bước tool). |
| XSS & Open Redirect | Unit test `e()` & `safe_next_path()` | **Đạt:** chặn `<script>`, `//evil`, `https://evil`, `\`, CRLF injection. | Cần kiểm tra bổ sung template JS phía client. |
| Thanh toán VNPay | Unit test `VnpayGateway::verify()` | **Đạt:** từ chối sửa `vnp_Amount`, sai `vnp_TmnCode`, thiếu `vnp_SecureHash`, tham số dạng mảng. | Không gọi cổng VNPay thật trong unit test. |
| Phân quyền & IDOR | Rà soát `AdminController` + Lịch sử PCG UAT-30, 46, 47, 54 | **Đạt theo rà soát & PCG 19/11:** ĐV không xem được tour/đơn/chi trả của ĐV khác; CCCD ẩn khỏi trang quản trị. | Chưa chạy bộ Postman động (đã chuẩn bị collection). |
| Bí mật / Cấu hình | Quét toàn bộ `src/` | **Đạt:** 0 khóa riêng/API key hardcode; `.env` nằm trong `.gitignore` và có `.htaccess` chặn truy cập. | Kiểm tra trên repo cục bộ. |
