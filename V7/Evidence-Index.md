# Minh chứng LocalTour V7 · 17/12/2026

Trong sheet **Hồ sơ**, dòng 5–41 hướng dẫn đọc 37 tệp JSON. Lọc theo mốc đo ở cột A hoặc loại minh chứng ở cột G. Sau khi giải nén toàn bộ gói, mở Excel và chọn tên tệp ở cột B. Nếu xem trên Drive, tra đường dẫn ở cột J trong thư mục V7 đã giải nén. Dòng 45–107 giữ 63 nguồn lịch sử. Cột C ghi SHA-256 của tệp đúng như GitHub trả về. Bản sao cùng tên trong Evidence/ có thể có mã băm khác; với tệp trong gói, dùng SHA256SUMS.txt.

[Mở sổ Excel trong gói](LocalTour-MinhChung.xlsx) · [Mở trên Drive](https://docs.google.com/spreadsheets/d/1lzBVktzO883pOT2_JfWWkVQlJXl9n5PU/edit)

Từ **Tổng quan**, chọn **Thực thi** để tra mã TC, **Hồi quy** để xem 36 mã UAT hoặc **Giờ công** để xem tám việc Sprint 4. **Phiếu UAT** ghi kết quả PCG 19/11 ở cột C, kết quả nội bộ ở cột E–H và ngày thử RC-2 ở cột J. Chưa có lượt PCG mới. Các tệp HTML vẫn dùng được khi xem ngoại tuyến.

[Sổ Excel](LocalTour-MinhChung.xlsx) · [Dashboard](Dashboard.html) (chỉ có trong thư mục làm việc) · [Báo cáo](Report.pdf) · [Đối chiếu phản biện](Audit.md) · [Mã băm](SHA256SUMS.txt)

Bản đối chiếu gồm 24 sổ Excel, 18 tài liệu Markdown và phụ lục A–F. Dùng SHA256SUMS.txt để kiểm tra bản nộp. Bản trên Drive có thể khác bản nộp.

Tra cứu theo mã ngay trong từng bảng. Cột kết quả gốc giữ ngày kiểm thử. Các cột RC-2 ghi riêng bằng chứng nội bộ ngày 17/12. Đường dẫn Evidence/ tính từ thư mục V7. Liên kết tương đối trong tài liệu lịch sử sử dụng cấu trúc kho gốc.

RC-2 ddfab9f là bằng chứng nội bộ. Không tổ chức lại UAT trong khuôn khổ đồ án. 36 ca chưa xác nhận giữ kết quả PCG ngày 19/11. Tám việc Sprint 4 có tổng dự toán 11 giờ, chưa có xác nhận thực tế. Chưa đề nghị phát hành.

## Sổ quản lý và kiểm thử

| Tệp | Nội dung đối chiếu |
|---|---|
| [00_Baseline_Inventory_and_Access_Report.xlsx](Evidence/QAQC/00_Project_Control/00_Baseline_Inventory_and_Access_Report.xlsx) | Access_Summary • A1:E12 |
| [01_Document_Evidence_Gap_Analysis.xlsx](Evidence/QAQC/00_Project_Control/01_Document_Evidence_Gap_Analysis.xlsx) | Gap_Analysis • A1:I13 |
| [02_Cross_Document_Consistency_Register.xlsx](Evidence/QAQC/00_Project_Control/02_Cross_Document_Consistency_Register.xlsx) | Consistency_Register • A1:I24 |
| [03_Change_Log.xlsx](Evidence/QAQC/00_Project_Control/03_Change_Log.xlsx) | Change_Log • A1:H11 |
| [04_Decision_and_Assumption_Log.xlsx](Evidence/QAQC/00_Project_Control/04_Decision_and_Assumption_Log.xlsx) | Decisions_Assumptions • A1:G11 |
| [Corrective_and_Preventive_Action_Register.xlsx](Evidence/Registers/Corrective_and_Preventive_Action_Register.xlsx) | CAPA_Register • A4:I9 • CAPA-01 đến CAPA-04, ngoại lệ mã băm dòng 8 và đề xuất CAPA-05 cho NC-01 dòng 9. |
| [Defect_Register.xlsx](Evidence/Registers/Defect_Register.xlsx) | Defect_Register • A1:O26 |
| [Environment_and_Configuration_Register.xlsx](Evidence/QAQC/03_QC_Test_Management/Environment_and_Configuration_Register.xlsx) | Environments • A1:J13 |
| [Nonconformance_Register.xlsx](Evidence/Registers/Nonconformance_Register.xlsx) | Nonconformances • A1:K7 |
| [Open_Gaps_and_Limitations.xlsx](Evidence/QAQC/06_Final_Audit/Open_Gaps_and_Limitations.xlsx) | Open_Gaps_Limitations • A1:F10 |
| [Quality_Metrics_Dashboard.xlsx](Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dashboard.xlsx) | Quality_Dashboard • A17:F25 • chỉ số nghiệm thu, RC-2 và giờ xác nhận. |
| [Quality_Metrics_Dictionary.xlsx](Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Metrics_Dictionary.xlsx) | Metrics_Dictionary • A1:G21 |
| [Quality_Objectives_and_Acceptance_Criteria.xlsx](Evidence/QAQC/01_SQA_Planning/Quality_Objectives_and_Acceptance_Criteria.xlsx) | Quality_Objectives • A1:J10 |
| [RTM_Master.xlsx](Evidence/Registers/RTM_Master.xlsx) | RTM_Master • A4:Q68 • 65 dòng, 46 yêu cầu. Cột Q ghi ca có bằng chứng RC-2. |
| [Report_Readiness_Checklist.xlsx](Evidence/QAQC/06_Final_Audit/Report_Readiness_Checklist.xlsx) | 32_Item_Completion_Checklist • D37:D40 • 20 đạt, 4 có giới hạn, 2 một phần hoặc thiếu xác nhận, 6 chưa đạt. |
| [Requirements_Baseline_and_Change_History.xlsx](Evidence/QAQC/02_Requirements_and_Design_Quality/Requirements_Baseline_and_Change_History.xlsx) | Requirements_Baseline • I4:I68 • truy vết RC-2. CR_History • E5:G6 • quyết định 13/11 và phạm vi bổ sung 15/11. |
| [Retest_and_Regression_Matrix.xlsx](Evidence/QAQC/03_QC_Test_Management/Retest_and_Regression_Matrix.xlsx) | Retest_Regression • A1:H11 |
| [Root_Cause_Analysis.xlsx](Evidence/Registers/Root_Cause_Analysis.xlsx) | RCA_5Whys • A1:F7 |
| [SQA_Review_Checklists.xlsx](Evidence/QAQC/01_SQA_Planning/SQA_Checklists/SQA_Review_Checklists.xlsx) | SQA_Review_Findings • A1:M13 |
| [SQA_Roles_and_Responsibilities.xlsx](Evidence/QAQC/01_SQA_Planning/SQA_Roles_and_Responsibilities.xlsx) | SQA_Roles_RACI • A1:F10 |
| [Test_Case_Catalog.xlsx](Evidence/Registers/Test_Case_Catalog.xlsx) | Test_Case_Catalog • O4:P72 • 69 ca, tách lượt đầu và bổ sung. |
| [Test_Data_Catalog.xlsx](Evidence/QAQC/03_QC_Test_Management/Test_Data_Catalog.xlsx) | Test_Data_Catalog • A1:H12 |
| [Test_Execution_Register.xlsx](Evidence/Registers/Test_Execution_Register.xlsx) | Historical_Runs_Summary • A18:N54 • 37 dòng kiểm chứng. Baseline_Reconciliation F:G • đối chiếu theo ca. |
| [UAT_Reconciliation.xlsx](Evidence/Registers/UAT_Reconciliation.xlsx) | UAT_64_Reconciliation • G4:G67 • kết quả PCG. M4:O67 • hành vi, giới hạn và log. |

## Kế hoạch, rà soát và đánh giá

| Tệp | Nội dung đối chiếu |
|---|---|
| [Architecture_and_Data_Consistency_Audit.md](Evidence/QAQC/02_Requirements_and_Design_Quality/Architecture_and_Data_Consistency_Audit.md) | RCA-02 • DEF-16 · Dữ liệu thử · Thanh toán |
| [Design_Review_Record.md](Evidence/QAQC/02_Requirements_and_Design_Quality/Design_Review_Record.md) | Truy vết · Dữ liệu thử · RCA-02 • DEF-16 |
| [Evidence_Reconciliation_2026-12-03.md](Evidence/QAQC/06_Final_Audit/Evidence_Reconciliation_2026-12-03.md) | Đối chiếu TC-01 đến TC-49, bảng 19 cặp RTM, EXC-HASH-001, kiểm thử tích hợp, thanh toán và hồi quy nội bộ |
| [Final_Documentation_Audit.md](Evidence/QAQC/06_Final_Audit/Final_Documentation_Audit.md) | Quản lý cấu hình · PCG • 19/11 · Hồi quy nội bộ · SonarQube · Sprint 4 · EXC-HASH-001 · Cài đặt |
| [Installation_and_Compatibility_Report.md](Evidence/QAQC/03_QC_Test_Management/Installation_and_Compatibility_Report.md) | Cài đặt · Kiểm thử tích hợp |
| [LocalTour_QA_QC_Completion_Master_Plan.md](Evidence/QAQC/LocalTour_QA_QC_Completion_Master_Plan.md) | Quản lý cấu hình · Trách nhiệm · PCG • 19/11 · Hồi quy nội bộ · Cài đặt · SonarQube · Sprint 4 |
| [Master_Test_Plan.md](Evidence/QAQC/03_QC_Test_Management/Master_Test_Plan.md) | Truy vết · Kiểm thử tích hợp · Dữ liệu thử · Thanh toán · Hồi quy nội bộ · PCG • 19/11 |
| [P0_Followup_2026-12-03.md](Evidence/QAQC/06_Final_Audit/P0_Followup_2026-12-03.md) | Thanh toán · RCA-02 • DEF-16 · Hồi quy nội bộ · PCG • 19/11 |
| [Performance_Test_Report.md](Evidence/QAQC/03_QC_Test_Management/Performance_Test_Report.md) | Tải cục bộ · EXC-HASH-001 · Dữ liệu thử |
| [Quality_Evaluation_Report.md](Evidence/QAQC/04_Metrics_and_Quality_Evaluation/Quality_Evaluation_Report.md) | Truy vết · PCG • 19/11 · Bảo mật · Tải cục bộ · SonarQube · Sprint 4 |
| [README.md](Evidence/QAQC/README.md) | Quản lý cấu hình · PCG • 19/11 · Kiểm thử tích hợp · SonarQube · Sprint 4 |
| [Requirements_Review_Record.md](Evidence/QAQC/02_Requirements_and_Design_Quality/Requirements_Review_Record.md) | Truy vết · Quản lý cấu hình · PCG • 19/11 |
| [SQA_Plan.md](Evidence/QAQC/01_SQA_Planning/SQA_Plan.md) | Trách nhiệm · Quản lý cấu hình · SonarQube · PCG • 19/11 · Sprint 4 |
| [SQA_Review_and_Audit_Plan.md](Evidence/QAQC/01_SQA_Planning/SQA_Review_and_Audit_Plan.md) | Trách nhiệm · Quản lý cấu hình · EXC-HASH-001 · SonarQube · PCG • 19/11 |
| [SUPPLEMENT_Code_and_DB_Review_2026-12-02.md](Evidence/QAQC/01_SQA_Planning/Review_Records/SUPPLEMENT_Code_and_DB_Review_2026-12-02.md) | Bảo mật · RCA-02 • DEF-16 · SonarQube |
| [Security_Test_Report.md](Evidence/QAQC/03_QC_Test_Management/Security_Test_Report.md) | Bảo mật · SonarQube · Thanh toán |
| [TC40_Observation_Sheet.md](Evidence/QAQC/06_Final_Audit/TC40_Observation_Sheet.md) | TC-40 • NFR-01 · PCG • 19/11 |
| [V14_Closure_Triage_and_NFR_2026-12-03.md](Evidence/QAQC/06_Final_Audit/V14_Closure_Triage_and_NFR_2026-12-03.md) | PCG • 19/11 · Hồi quy nội bộ · Thanh toán · Tải cục bộ |

## Phụ lục

| Tệp | Nội dung đối chiếu |
|---|---|
| [PhuLuc_A-F.docx](Evidence/QAQC/PhuLuc_A-F.docx) (chỉ có trong thư mục làm việc; bản nộp: [Phụ lục A–F trong báo cáo](Report.pdf#page=76)) | 23 ảnh xếp dọc, kèm bảng A–C |

## Nguồn lịch sử

Năm tệp nguồn dưới đây được dẫn trong báo cáo nhưng không đóng gói trong ZIP. Bản lưu trên GitHub tại mốc fb477c6 dùng để tra lại phạm vi ban đầu.

- [S6-03 Hướng dẫn sử dụng.docx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/LocalTour%20-%20T%C3%A0i%20li%E1%BB%87u%20d%E1%BB%B1%20%C3%A1n%20v%C3%A0%20minh%20ch%E1%BB%A9ng%20ki%E1%BB%83m%20th%E1%BB%AD/S6-03%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20s%E1%BB%AD%20d%E1%BB%A5ng.docx)
- [S6-02 Hướng dẫn cài đặt.docx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/LocalTour%20-%20T%C3%A0i%20li%E1%BB%87u%20d%E1%BB%B1%20%C3%A1n%20v%C3%A0%20minh%20ch%E1%BB%A9ng%20ki%E1%BB%83m%20th%E1%BB%AD/S6-02%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20c%C3%A0i%20%C4%91%E1%BA%B7t.docx)
- [BaoCao_Sprint3_LocalTour.docx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/Tu%E1%BA%A7n%203/BaoCao_Sprint3_LocalTour.docx)
- [S6-04 Kế hoạch, checklist và kết quả UAT.xlsx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/LocalTour%20-%20T%C3%A0i%20li%E1%BB%87u%20d%E1%BB%B1%20%C3%A1n%20v%C3%A0%20minh%20ch%E1%BB%A9ng%20ki%E1%BB%83m%20th%E1%BB%AD/S6-04%20K%E1%BA%BF%20ho%E1%BA%A1ch%2C%20checklist%20v%C3%A0%20k%E1%BA%BFt%20qu%E1%BA%A3%20UAT.xlsx)
- [SRC-1 Mã nguồn ứng dụng.docx](https://github.com/cucuctt1/qaqc_rp/blob/fb477c6bc99b01771bd0ae94a1f3ff4086ff777f/Nh%C3%B3m01_Qu%E1%BA%A3n%20L%C3%AD%20D%E1%BB%B1%20%C3%81n%20CNTT/LocalTour%20-%20T%C3%A0i%20li%E1%BB%87u%20d%E1%BB%B1%20%C3%A1n%20v%C3%A0%20minh%20ch%E1%BB%A9ng%20ki%E1%BB%83m%20th%E1%BB%AD/SRC-1%20M%C3%A3%20ngu%E1%BB%93n%20%E1%BB%A9ng%20d%E1%BB%A5ng.docx)
