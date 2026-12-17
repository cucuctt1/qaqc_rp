# KẾ HOẠCH KIỂM THỬ TỔNG THỂ (MASTER TEST PLAN — WORKING COPY v1.1)

| Thuộc tính | Giá trị |
| --- | --- |
| Cơ sở kế thừa | `tests/test_plan.md` v1.0 (bảo toàn nguyên trạng) + `qa-qc-agent-prompt.md` + `qa-qc-test-completion.md` |
| Ngày lập và rà soát | Lập bổ sung 02/12 và rà soát 17/12/2026 |
| Baseline | SRS v1.2, 39 US, 36 FR, 10 NFR, 64 UAT, 49 System TC (`TC-01`–`TC-49`) + 20 Automated TC (`TC-050`–`TC-069`) |

## 1. Phân loại các mức kiểm thử (Testing Taxonomy)
1. **Static Verification & Review:** `php -l`, kiểm tra kiến trúc không SQL trực tiếp, quét CSRF, quét bí mật (đã chạy 2026-12-02).
2. **Automated Unit Testing (CLI):** kiểm thử cô lập `VnpayGateway`, `VietQr`, `helpers.php`, `Core\Database` guard, `Core\Router`, `Core\Env` (đã chạy 2026-12-02: 19/19 Pass).
3. **Database Integration Testing:** chạy stored procedure trên DB dùng thử độc lập (`LOCALTOUR_TEST_DB`, cổng 3308 — hiện SKIP để bảo vệ DB hiện hữu).
4. **System / E2E Testing:** bộ `TC-01`–`TC-49` và các đợt Sprint 3–5 (`TC-LT-01`–`TC-LT-118`).
5. **Internal Pre-UAT Verification:** chạy thử nội bộ 13–15/11 (54 & 64 ca) và kiểm tra lại 21/11 (8 ca) — **không thay thế UAT chính thức**.
6. **User Acceptance Testing (UAT):** do nhóm PCG thực hiện độc lập (`UAT-01`–`UAT-64`, ngày 19/11).

## 2. Lộ trình 3+ vòng kiểm thử & Công cụ (theo `qa-qc-agent-prompt.md`)
- **Vòng 1 (Đánh giá ban đầu):** kiểm tra điều kiện vào, chạy kiểm thử theo rủi ro (tìm/lọc/so sánh, đặt tour/giữ chỗ, VNPay/VietQR, phân quyền).
- **Vòng 2 (Xác nhận bản sửa & hồi quy):** retest từng defect, chạy hồi quy vùng ảnh hưởng. Regression.html đối chiếu 36 mã chưa đạt trọn vẹn. Có 25 ca một phần thiếu ghi chú chi tiết. Điểm thử đề nghị và log nội bộ không thay thế xác nhận của PCG.
- **Vòng 3.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.
- **Công cụ.** Newman đạt 15/15 yêu cầu và 29/29 xác nhận. Selenium trên Edge 159 đạt 21 bước. Các phép thử dùng PHP 8.2.12 và MariaDB 10.4.32 tạm trên máy cục bộ. Không cộng số bước vào số ca UAT. JMeter 5.6.3 ghi 500/500 mẫu HTTP 200 với 20 người dùng ảo, 5 vòng, 5 tuyến. Trung bình 218,19 ms, p95 357 ms, tối đa 424 ms. Tốc độ 51,04 yêu cầu/giây theo khoảng 9,796 giây. Chưa đo lại trên hosting. Tách CSDL mẫu theo lượt chạy. Bộ catalog có 27 tour sau điều chỉnh trạng thái, Postman có 29 tour. TC-08 dùng hai phiên gửi nối tiếp. Chưa chứng minh xử lý đồng thời trên hosting.

## 3. Tiêu chí vào / ra và điều kiện dừng
Áp dụng đầy đủ 32 tiêu chí trong `qa-qc-test-completion.md` (chi tiết đánh giá tại `06_Final_Audit/Report_Readiness_Checklist.xlsx`). G5 mở. Chưa đề nghị phát hành.
