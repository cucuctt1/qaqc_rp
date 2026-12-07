# Handoff LocalTour QA/QC v1.6

Ngày 03/12/2026, giờ Việt Nam. Nhánh `test_1`, nối tiếp `b41e86e` ([Handoff v1.5](HANDOFF_LocalTour_SQA_QC_v1.5.md)) và commit `0ed566a`. Bản này đóng toàn bộ các đầu việc kỹ thuật có thể thực hiện cục bộ còn tồn từ v1.4/v1.5 (triage 8 finding SonarQube, ngoại lệ hash `DEV-EV-R1-008`, hồ sơ CR2, đo tải đại diện JMeter 500 mẫu, đo cold-cache TC-42 5 mẫu/trang, thử cài đặt sạch S6-05 máy #1), sửa lỗi corrupt OOXML của file Word dự thảo, và bổ sung trọn bộ **14 ảnh chụp màn hình công cụ cho cả 2 vòng QA/QC (Round 1 Before → Round 2 After + V1.4 Closure)**.

**Trạng thái hiện tại.** Baseline giữ nguyên **48 Pass, 0 Một phần, 1 Chưa xác lập (`TC-40`)** trên 49 ca. Toàn bộ các nút thắt kỹ thuật cục bộ (SonarQube, JMeter, Postman, Selenium Edge, S6-05 máy #1, file Word mở được) đã được đóng sạch. Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu cuối** do các đầu việc cần sự tham gia của người/bên ngoài: `TC-40` (người dùng mục tiêu), PCG chạy lại 36 ca & ký mục 8–9 `S6-04`, `BLK-06` (khai báo IPN URL trên merchant sandbox), và bước biên tập đồng bộ số liệu + chèn ảnh vào file Word nộp bài.

- [Báo cáo đóng gói V1.4 (Triage, Hash Exception, CR2, NFR, S6-05)](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md)
- [Bộ 14 ảnh minh chứng công cụ 2 vòng & SHA-256](LocalTour_SQA_QC_Working/05_Evidence/tool_screenshots/README.md)
- [Báo cáo đánh giá chất lượng (đã đồng bộ)](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md)
- [Bản thảo Chương 3–5 (đã đồng bộ)](https://github.com/cucuctt1/qaqc_rp/blob/68bb9dff6464d655086c70d057d5f7361aa0e052/LocalTour_SQA_QC_Working/06_Final_Audit/QA_QC_Report_Draft_Chapters_03_05.md)

---

## 1. Đã hoàn thành trong lượt này (`0ed566a`)

| Hạng mục từ v1.4 / v1.5 | Kết quả | Minh chứng |
|---|---|---|
| **Triage 8 finding SonarQube** (`localtour-recovery-r2`) | **Đóng.** Xác minh từng dòng mã nguồn: **0 lỗi PHP Bugs/Code Smells**, **0 lỗ hổng HTTPS thực**. 8/8 cảnh báo JS/CSS/HTML được phân loại: `4 False Positive`, `3 Intentional A11y/UX`, `1 Minor Defer`. | [V14_Closure_Triage_and_NFR_2026-12-03.md](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) |
| **Ngoại lệ hash `EXC-HASH-001` (`DEV-EV-R1-008`)** | **Đóng.** Đối soát `before_jmeter_console.log` (`569` bytes, `SHA-256 = 95345c91...`): chỉ chứa 6 dòng lỗi cú pháp CLI JMeter bị hủy (`Unknown arg: .0.0.1 / errorlevel=1`), không chứa dữ liệu hiệu năng. | [V14_Closure_Triage_and_NFR_2026-12-03.md](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) |
| **Hồ sơ CR2 (`NC-01`) & Ma trận phạm vi tích hợp ngoài** | **Đóng.** Ghi nhận chính thức phạm vi tích hợp ngoài (VNPAY Sandbox, VietQR, reCAPTCHA, SMTP) và trạng thái `NC-01` / `BLK-06`. | [V14_Closure_Triage_and_NFR_2026-12-03.md](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) |
| **JMeter tải đại diện (`500` mẫu hỗn hợp)** | **Đạt (`QO-04` / `NFR-03`).** 20 VU × 5 loops × 5 endpoints = **`500/500 PASS` (`0.00%` lỗi)**, `APDEX = 0.979`, `avg = 280.15 ms`, `p95 = 486 ms`, `p99 = 700 ms`, `max = 808 ms` (`< 3,000 ms`), `42.09 req/s`. | [representative_jmeter_summary.json](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/representative_jmeter_summary.json) · [HTML Dashboard](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/html_representative_500/index.html) |
| **Đo `TC-42` / `QO-04` Cold-Cache 5 mẫu/trang** | **Đạt.** EdgeCore `158.0.4370.45` + CDP `Network.setCacheDisabled=true` trên 4 trang (`/`, `/tours`, `/tours/c0000000-...0001`, `/compare`) = **`20/20 PASS`** (`max = 1,757.1 ms < 3,000 ms`). | [tc42_5sample_cold_cache.json](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/tc42_5sample_cold_cache.json) |
| **Thử cài đặt sạch `S6-05` (Máy #1 — `QO-06`)** | **Đạt.** Bản sao sạch `LocalTour_Project/src` + MariaDB cô lập cổng `3309` (nạp 42 file SQL) → `check_install.php`: **`14 OK, 4 cảnh báo tùy chọn, 0 lỗi` (`ExitCode = 0`)**. | [s605_machine1_check_install.log](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-v14-closure/s605_machine1_check_install.log) |
| **Sửa lỗi corrupt `Bao_cao_QA_QC_LocalTour_UEH.docx`** | **Đã sửa cấu trúc OOXML.** Khắc phục thẻ `<w:r>` nằm trực tiếp dưới `<w:tc>` #24 (thiếu `<w:p>`) và 2 `<w:bookmarkStart>` mồ côi. File hiện mở bình thường trong Word (`SHA-256 = 42733d80...`). | [Bao_cao_QA_QC_LocalTour_UEH.docx](Bao_cao_QA_QC_LocalTour_UEH.docx) |
| **Chụp trọn bộ 14 ảnh công cụ (2 vòng QA/QC)** | **Hoàn tất.** 14 ảnh PNG `1440×950` phủ đối xứng Round 1 Before (`b6e648c`) → Round 2 After (`5fb5ba6`) + V1.4 Closure cho cả 4 công cụ (**SonarQube, JMeter, Postman, Selenium**), kèm bảng SHA-256 và gợi ý chú thích hình. | [05_Evidence/tool_screenshots/README.md](LocalTour_SQA_QC_Working/05_Evidence/tool_screenshots/README.md) |
| **Đồng bộ tài liệu Markdown** | **Đã cập nhật.** `Quality_Evaluation_Report.md` và `QA_QC_Report_Draft_Chapters_03_05.md` đã đồng bộ các chỉ số V1.4/V1.5. | [Quality_Evaluation_Report.md](LocalTour_SQA_QC_Working/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md) |

---

## 2. Bộ 14 ảnh minh chứng công cụ đã sẵn sàng chèn báo cáo

Thư mục: `LocalTour_SQA_QC_Working/05_Evidence/tool_screenshots/` (chi tiết kích thước, chú thích và SHA-256 xem trong [README.md](LocalTour_SQA_QC_Working/05_Evidence/tool_screenshots/README.md)):

- **SonarQube (5 ảnh):** `01a_sonarqube_projects_compare.png`, `01b_sonarqube_legacy_overview.png`, `02a_sonarqube_legacy_php_s1764.png` (lỗi `TRN-DEF-012` trước sửa), `01_sonarqube_overview_qg.png`, `02_sonarqube_issues.png`.
- **JMeter (5 ảnh):** `04a_jmeter_round1_legacy_10vu.png`, `04b_jmeter_round1_legacy_stats.png` (avg `275.15 ms`), `04_jmeter_html_recovery_10vu.png` (avg `19.97 ms`), `03_jmeter_html_dashboard_500.png`, `03b_jmeter_statistics_table_500.png` (p95 `486 ms`, max `808 ms`).
- **Postman CLI (2 ảnh):** `05a_postman_round1_legacy_fail.png` (`20/29`, `9 FAILED`), `05_postman_cli_runner_pass.png` (`29/29 PASS`).
- **Selenium WebDriver (2 ảnh):** `06a_selenium_round1_legacy_fail.png` (`4 FAILED / 1 PASSED` trên Legacy), `06_selenium_edge_pass.png` (Edge 158: `6/6` Smoke + `6/6` TC-38 + `20/20` TC-42 PASS).

---

## 3. Việc còn lại để hoàn thiện nộp bài

| Ưu tiên | Việc cần làm | Trạng thái / Người phụ trách |
|---|---|---|
| **P0 (Bắt buộc cho bản nộp Word)** | **Cập nhật nội dung `Bao_cao_QA_QC_LocalTour_UEH.docx`:** File Word hiện đã hết corrupt nhưng nội dung vẫn mang số liệu cũ (`10 Pass, 36 Một phần`), chưa có 14 ảnh công cụ và còn placeholder bìa (`[Số nhóm cần xác nhận]`, `[Danh sách thành viên và MSSV cần xác nhận]`). Cần đồng bộ sang baseline mới (`48 Pass / 0 Một phần / 1 Chưa xác lập`), kết quả thanh toán v1.5, đóng gói V1.4, điền thông tin nhóm và chèn bộ 14 ảnh công cụ (+ ảnh lỗi giao diện Round 1 & ảnh thanh toán). | Nhóm biên tập báo cáo |
| **P1 (Cần tương tác người/ngoài)** | **`TC-40` (Quan sát người dùng mục tiêu):** Thực hiện theo [TC40_Observation_Sheet.md](LocalTour_SQA_QC_Working/06_Final_Audit/TC40_Observation_Sheet.md) để đóng ca cuối cùng (`49/49`). | Nhóm QA / người dùng thử |
| **P1 (Cần tương tác ngoài)** | **`BLK-06` (IPN URL VNPAY):** Khai báo `https://localtour.alwaysdata.net/payments/vnpay/ipn` trên merchant sandbox và ghi nhận log IPN theo hướng dẫn ở [v1.5 mục 2](HANDOFF_LocalTour_SQA_QC_v1.5.md#2-còn-mở-ở-phần-thanh-toán). | Khôi (chủ merchant test) |
| **P1 (Nghiệm thu PCG)** | **PCG chạy lại 36 ca & ký mục 8–9 `S6-04`:** Bao gồm `UAT-21` đến `UAT-24` trên site. *(Nếu không kịp lịch PCG trước hạn nộp, ghi rõ trong Chương 5 phần Hạn chế & Khuyến nghị là "chưa đủ điều kiện nghiệm thu chính thức do chờ PCG").* | PCG / PM |
| **P2 (Tùy chọn củng cố `S6-05`)** | Chạy bổ sung `check_install.php` trên **máy độc lập thứ 2** nếu muốn đạt 2/2 máy cho `S6-05` (máy #1 đã đạt `14 OK, 0 lỗi`). | Thành viên khác trong nhóm |

---

## 4. Lưu ý môi trường & toàn vẹn

- Toàn bộ repo mã nguồn (`LocalTour_Project`, `localtour_project_legacy`, `localtour_project_recovery`) và MySQL gốc cổng `3308` **không bị chỉnh sửa**.
- SonarQube và các tiến trình MariaDB `3309` / PHP `8088` tạm thời đều đã được dừng sạch; user tạm chụp ảnh trên SonarQube (`qa_viewer_shot`, `qa_viewer_r1`) đã bị vô hiệu hóa.
- Trên máy Windows có cài `MSEdgeRedirect`, khi chạy Selenium với Edge cần trỏ thẳng binary `C:\Program Files (x86)\Microsoft\EdgeCore\158.0.4370.45\msedge.exe` thay vì `Edge\Application\msedge.exe`.
