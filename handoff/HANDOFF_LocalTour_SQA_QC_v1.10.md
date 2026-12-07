# Handoff LocalTour QA/QC v1.10

Ngày 03/12/2026, giờ Việt Nam. Nhánh `test_1`, nối tiếp [Handoff v1.9](HANDOFF_LocalTour_SQA_QC_v1.9.md). Người cập nhật: Nguyễn Minh Thức (Máy 2). Bản này:

- hoàn thành thử cài đặt sạch **S6-05 (`B01–B19`) cho Máy 2** trên commit `c54de06` (kèm đủ log `B01–B19`, 10 ảnh chụp web `B10–B16` và script tự động);
- điền cột Máy 2 vào biên bản S6-05 (Markdown & Word), cập nhật báo cáo Word `v1.6` (thêm tài liệu tham khảo `[34]`) và đồng bộ 4 Excel register (`Open_Gaps`, `Report_Readiness_Checklist`, `Quality_Objectives`, `Nonconformance`, gồm `CHK-05` và `BLK-05`).

**Trạng thái hiện tại.**

- Baseline: **49 Pass, 0 Một phần, 0 Chưa xác lập**.
- S6-05: **Máy 2 và Máy 3** đều đã chạy đủ `B01–B19` ngày 03/12/2026 — mỗi máy **`18 Đạt, 0 Không đạt, 1 Bỏ qua`** (`B18` tùy chọn), `check_install.php` đạt **`18 OK, 2 cảnh báo, 0 lỗi`**. Máy 1 có log cài sạch 03/12 (`14 OK, 0 lỗi`), chỉ còn điền bảng `B01–B19` cho Máy 1.
- Sản phẩm vẫn **chưa đủ điều kiện nghiệm thu** do còn PCG chạy lại 36 ca và ký `S6-04` mục 8–9.

## 1. Đã làm trong lượt này

| Việc | Kết quả |
| --- | --- |
| **S6-05 Máy 2 (`B01–B19`)** | **Máy và bản thử:** Laptop MSI Thin 15 B12UC, Windows 11 Pro 24H2 (build 26100), XAMPP 8.0.30 (`C:\xampp`, Apache 2.4.58 / MariaDB 10.4.32 cô lập cổng `3306`, không đụng MySQL cổng `3308`), PHP `8.4.0` (`PHP_BIN`), clone `main` `c54de06` lúc 22:04 ngày 03/12. **Kết quả:** `18 Đạt, 0 Không đạt, 1 Bỏ qua` (`B18` tùy chọn). `check_install.php`: `18 OK, 2 cảnh báo, 0 lỗi`. Apache cổng 80 (`B10` trả `200`, 29 tour; `B11` `.env` trả `403`). PHP built-in server cổng `8088` (`L01`, vì `8080` bận `tomcat8`): `B12–B16` đạt, đặt thành công đơn `LT511925`, xác nhận VNPay/VietQR tạm ngưng khi chưa có khóa và đơn xuất hiện trong `/admin/bookings`. `B17` tạo/xóa Task Scheduler thành công; `B19` tái hiện & xử lý dòng 1 bảng Xử lý sự cố. **Hồ sơ:** [RESULTS.md Máy 2](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-03-s605-may2/RESULTS.md). |
| **Biên bản S6-05 (MD & Word)** | Đã điền đủ cột Máy 2, ghi chú `L01` (cổng `8080` bận `tomcat8`) và `L02` (đặt `PHP_BIN` khi XAMPP có PHP `8.0.30 < 8.2`), kết luận và đề xuất trong [05-bien-ban-thu-cai-dat.md](LocalTour_Project/docs/sprint6/05-bien-ban-thu-cai-dat.md) và [S6-05 Kết quả thử cài đặt trên máy khác.docx](<Nhóm01_Quản Lí Dự Án CNTT/LocalTour - Tài liệu dự án và minh chứng kiểm thử/S6-05 Kết quả thử cài đặt trên máy khác.docx>). |
| **Báo cáo Word `v1.6`** | Cập nhật 6 chỗ từ "còn Máy #2" sang "Máy #2 và Máy #3 đủ B01–B19" và thêm mục tài liệu tham khảo `[34]` dẫn tới `2026-12-03-s605-may2` trong [Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx](Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx). Giữ nguyên dòng bìa `Nhóm thực hiện: [Số nhóm cần xác nhận]` theo yêu cầu chờ nhóm chốt. |
| **Registers & V1.4 Closure** | Đồng bộ `BLK-02`, `BLK-05` ([Open_Gaps_and_Limitations.xlsx](LocalTour_SQA_QC_Working/06_Final_Audit/Open_Gaps_and_Limitations.xlsx)), `CHK-05`, `CHK-21` ([Report_Readiness_Checklist.xlsx](LocalTour_SQA_QC_Working/06_Final_Audit/Report_Readiness_Checklist.xlsx)), `QO-06` ([Quality_Objectives_and_Acceptance_Criteria.xlsx](LocalTour_SQA_QC_Working/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx)), `NC-03` ([Nonconformance_Register.xlsx](LocalTour_SQA_QC_Working/01_SQA_Planning/Nonconformance_Register.xlsx)) và [V14_Closure_Triage_and_NFR_2026-12-03.md](LocalTour_SQA_QC_Working/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md). |

Mật khẩu admin sinh ở `B08` đã che (`<redacted>`) trong log; toàn bộ máy chủ tạm (`3306`, `8088`), thư mục dữ liệu tạm và bản clone thử đã dọn sạch.

## 2. Việc còn lại

| Mục | Việc | Người phụ trách |
| --- | --- | --- |
| **UAT của PCG (`NC-04`)** | PCG chạy lại 36 ca và ký `S6-04` mục 8–9. | PCG / PM |
| **S6-05 Máy 1 (`NC-03`, `CHK-21`)** | Điền bảng `B01–B19` cho Máy 1 từ lượt cài sạch 03/12 nếu muốn đủ 3/3 biên bản. | Lê Trung Phong |
| **Chốt bìa & khóa gói nộp** | Điền số nhóm trên trang bìa [Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx](Bao_cao_QA_QC_LocalTour_UEH_v1.6.docx), xác nhận bảng phân công/mức độ hoàn thành, soát lại checklist và khóa gói. | Nhóm trưởng / cả nhóm |
