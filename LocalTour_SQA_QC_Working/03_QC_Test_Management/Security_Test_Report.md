# BÁO CÁO KIỂM THỬ BẢO MẬT (SECURITY TEST REPORT — BỔ SUNG 2026-12-02)

- **Phiên bản kiểm tra:** `LocalTour_Project` nhánh `qa/sqa-qc-completion` @ `cd46c1f` (mã ứng dụng giống hệt `main` @ `c3859d5`).
- **Phương pháp:** Kiểm tra tĩnh tự động + Kiểm thử đơn vị bảo mật (`tests/automated/run.php`) + Đối chiếu kết quả kiểm thử phân quyền lịch sử (Sprint 4–5 & PCG UAT).

| Hạng mục bảo mật | Phương pháp kiểm chứng | Kết quả thực tế | Giới hạn |
| --- | --- | --- | --- |
| SQL Injection | Static scan + Unit test `Core\Database::call()` | **Đạt:** 0 SQL trực tiếp trong `src/app/`; whitelist regex chặn mọi chuỗi tiêm (`; DROP TABLE`). | Chưa chạy dynamic sqlmap trên HTTP. |
| CSRF | Rà soát tĩnh | 78/78 POST từ trình duyệt có CSRF | Chưa kiểm thử động toàn diện |
| XSS & Open Redirect | Unit test `e()` & `safe_next_path()` | **Đạt:** chặn `<script>`, `//evil`, `https://evil`, `\`, CRLF injection. | Cần kiểm tra bổ sung template JS phía client. |
| Thanh toán VNPay | Unit test `VnpayGateway::verify()` | **Đạt:** từ chối sửa `vnp_Amount`, sai `vnp_TmnCode`, thiếu `vnp_SecureHash`, tham số dạng mảng. | Không gọi cổng VNPay thật trong unit test. |
| TC-11, TC-28 | CSDL và HTTP | TC-11 và TC-28 có lượt CSDL trong Evidence/RC2.txt và lượt HTTP mang nhãn TC11_HTTP, TC28_HTTP trong Evidence/Run6/modules/payout.log. Không tính lặp các phép kiểm hỗ trợ. Thanh toán mô phỏng. | Chưa xác nhận cổng ngoài của PCG |
| Phân quyền & IDOR | Rà soát `AdminController` + Lịch sử PCG UAT-30, 46, 47, 54 | **Đạt theo rà soát & PCG 19/11:** ĐV không xem được tour/đơn/chi trả của ĐV khác; CCCD ẩn khỏi trang quản trị. | Chưa chạy bộ Postman động (đã chuẩn bị collection). |
| Bí mật / Cấu hình | Quét toàn bộ `src/` | **Đạt:** 0 khóa riêng/API key hardcode; `.env` nằm trong `.gitignore` và có `.htaccess` chặn truy cập. | Kiểm tra trên repo cục bộ. |

Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI. Cổng phân tích tĩnh không thay thế kiểm thử bảo mật động.

## Phạm vi rà soát tĩnh ngày 02/12/2026

Theo hồ sơ rà soát mã và cơ sở dữ liệu, 152 tuyến gồm 73 GET và 79 POST. Trong 79 POST, 78 tuyến nhận yêu cầu từ trình duyệt được kiểm tra CSRF. Webhook còn lại dùng HMAC và nằm ngoài mẫu CSRF. Kết quả 78/78 chỉ áp dụng cho mẫu rà soát tĩnh này.
