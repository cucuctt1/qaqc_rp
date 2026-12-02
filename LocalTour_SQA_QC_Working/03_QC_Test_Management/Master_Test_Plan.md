# KẾ HOẠCH KIỂM THỬ TỔNG THỂ (MASTER TEST PLAN — WORKING COPY v1.1)

| Thuộc tính | Giá trị |
| --- | --- |
| Cơ sở kế thừa | `tests/test_plan.md` v1.0 (bảo toàn nguyên trạng) + `qa-qc-agent-prompt.md` + `qa-qc-test-completion.md` |
| Phiên bản / Ngày | 1.1 (Working Supplement) — 2026-12-02 |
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
- **Vòng 2 (Xác nhận bản sửa & hồi quy):** retest từng defect, chạy hồi quy vùng ảnh hưởng.
- **Vòng 3 (Kiểm tra bản bàn giao & UAT):** smoke test, hồi quy bắt buộc, bàn giao PCG chạy UAT.
- **Công cụ hỗ trợ:** PHP CLI Suite (đã chạy), Excel Workbook (đã lập), Draw.io Workflow (`Tools/LocalTour_QA_QC_Workflow.drawio`), Postman Collection (`Tools/LocalTour_API_Postman_Collection.json`), JMeter Spec (`Tools/LocalTour_JMeter_Plan_Spec.md`). Các công cụ cần chụp màn hình (Selenium/Postman GUI/SonarQube/JMeter) đang **tạm dừng theo yêu cầu chủ dự án**.

## 3. Tiêu chí vào / ra và điều kiện dừng
Áp dụng đầy đủ 32 tiêu chí trong `qa-qc-test-completion.md` (chi tiết đánh giá tại `06_Final_Audit/Report_Readiness_Checklist.xlsx`).
