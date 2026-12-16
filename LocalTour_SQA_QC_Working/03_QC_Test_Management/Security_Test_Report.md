# BÁO CÁO KIỂM THỬ BẢO MẬT (SECURITY TEST REPORT — BỔ SUNG 2026-12-02)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Bảo mật.** Rà soát tĩnh ghi nhận 78/78 POST có CSRF, không phát hiện SQL trực tiếp hoặc bí mật hardcode trong phạm vi rà soát. Chưa có kiểm thử xâm nhập động toàn diện.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**Thanh toán.** TC-11 và TC-28 có lượt CSDL trong Evidence/RC2.txt và lượt HTTP mang nhãn TC11_HTTP, TC28_HTTP trong Evidence/Run6/modules/payout.log. Không tính lặp các phép kiểm hỗ trợ. Thanh toán mô phỏng.  
Nguồn trong gói LocalTour V7, Dashboard.html, mục Thực thi.

---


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
