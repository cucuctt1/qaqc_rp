# LocalTour — Gói Hồ Sơ & Minh Chứng SQA/QC Bổ Sung (`LocalTour_SQA_QC_Working`)

## Đối chiếu V7 · 17/12/2026 · RC-2 ddfab9f

Dùng phần này để đọc kết quả tại thời điểm nộp. Các mốc kiểm tra và kế hoạch bên dưới giữ phạm vi tại ngày lập. Nhóm chưa đề nghị phát hành.

**Quản lý cấu hình.** RC-1 c54de06 là mốc so sánh. RC-2 ddfab9f gồm ba commit sau RC-1, lưu trong Evidence/RC2.bundle. Chưa đủ hồ sơ phê duyệt yêu cầu thay đổi CR2. NC-01 chưa thể đóng.  
Nguồn trong gói LocalTour V7, Bảng 3.8, tr. 35 và README.md.

**PCG • 19/11.** Giữ kết quả độc lập của 64 ca gồm 28 đạt, 32 một phần, 2 không đạt và 2 bị chặn. Không thể tổ chức thêm UAT trong đồ án. QO-02 chưa đạt với 28/61 Must. G5 và NC-04 còn mở.  
Nguồn trong gói LocalTour V7, Bảng 5.2, tr. 62 và Phụ lục B.

**Kiểm thử tích hợp.** Newman đạt 15/15 yêu cầu và 29/29 xác nhận. Selenium trên Edge 159 đạt 21 bước. Các phép thử dùng PHP 8.2.12 và MariaDB 10.4.32 tạm trên máy cục bộ. Không cộng số bước vào số ca UAT.  
Nguồn trong gói LocalTour V7, Bảng 4.16, tr. 59 và Evidence/Run6.

**SonarQube.** Cấu hình 11 ngưỡng. RC-1 đạt 2/6 điều kiện trả về, RC-2 đạt 9/9. Độ phủ toàn dự án là 413/5.433 dòng (7,6%). Chỉ có 2/2 dòng mới cần đo. CAPA-04 còn mở cho mở rộng kiểm thử và tích hợp CI.  
Nguồn trong gói LocalTour V7, Bảng 4.15, tr. 58 và Evidence/RC2/gate.json.

**Sprint 4.** Tám việc có tổng dự toán 11 giờ, chưa có giờ xác nhận. Giữ 190 giờ kế hoạch WBS, 179 giờ kế hoạch và 191,2 giờ ghi thực hiện trong Effort Log. 202,2 giờ là giả định. Không cộng 11 giờ vào CoQ thực tế.  
Nguồn trong gói LocalTour V7, Bảng 5.3–5.4, tr. 63 và Effort.md.

---


Gói hồ sơ được xây dựng ngày **2026-12-02** dựa trên kiểm toán toàn bộ **64 tệp Drive** (`Nhóm01_Quản Lí Dự Án CNTT`) và **399 tệp Repository** (`LocalTour_Project` @ `c3859d5`, nhánh QA `cd46c1f`), bảo toàn nguyên vẹn 100% tài liệu gốc.

## Cấu trúc thư mục
- `00_Project_Control/`: Baseline Inventory (64 Drive + 399 Repo), Gap Analysis, Cross-Document Consistency Register (11 mục), Change Log, Decision & Assumption Log.
- `01_SQA_Planning/`: `SQA_Plan.md`, `Quality_Objectives_and_Acceptance_Criteria.xlsx`, `SQA_Roles_and_Responsibilities.xlsx`, `SQA_Review_and_Audit_Plan.md`, `SQA_Review_Checklists.xlsx`, `Review_Records/SUPPLEMENT_Code_and_DB_Review_2026-12-02.md`, `Nonconformance_Register.xlsx`.
- `02_Requirements_and_Design_Quality/`: `Requirements_Baseline_and_Change_History.xlsx`, `RTM_Master.xlsx`, các biên bản rà soát yêu cầu/thiết kế/kiến trúc.
- `03_QC_Test_Management/`: `Master_Test_Plan.md`, `Test_Case_Catalog.xlsx` (`TC-01`–`TC-49` + `TC-050`–`TC-069`), `Test_Execution_Register.xlsx`, `Defect_Register.xlsx` (`DEF-01`–`DEF-21`), `Retest_and_Regression_Matrix.xlsx`, `UAT_Reconciliation.xlsx` (`UAT-01`–`UAT-64`), `Test_Data_Catalog.xlsx`, `Environment_and_Configuration_Register.xlsx`, các báo cáo Security / Performance / Installation, và thư mục `Tools/` (Postman Collection, Draw.io Workflow, JMeter Plan Spec).
- `04_Metrics_and_Quality_Evaluation/`: `Quality_Metrics_Dictionary.xlsx`, `Quality_Metrics_Dashboard.xlsx`, `Quality_Evaluation_Report.md`, `Root_Cause_Analysis.xlsx`, `Corrective_and_Preventive_Action_Register.xlsx`.
- `05_Evidence/automated-test-results/`: Kết quả thô `console.log`, `results.json`, `junit.xml` từ lần chạy CLI ngày 2026-12-02 (`19/19 Pass, 0 Fail, 1 DB integration SKIP`).
- `06_Final_Audit/`: `Final_Documentation_Audit.md`, `Report_Readiness_Checklist.xlsx` (đủ 32 tiêu chí `qa-qc-test-completion.md`), `Open_Gaps_and_Limitations.xlsx`.
