# LocalTour — Gói Hồ Sơ & Minh Chứng SQA/QC Bổ Sung (`LocalTour_SQA_QC_Working`)

Gói hồ sơ được xây dựng ngày **2026-12-02** dựa trên kiểm toán toàn bộ **64 tệp Drive** (`Nhóm01_Quản Lí Dự Án CNTT`) và **399 tệp Repository** (`LocalTour_Project` @ `c3859d5`, nhánh QA `cd46c1f`), bảo toàn nguyên vẹn 100% tài liệu gốc.

## Cấu trúc thư mục
- `00_Project_Control/`: Baseline Inventory (64 Drive + 399 Repo), Gap Analysis, Cross-Document Consistency Register (11 mục), Change Log, Decision & Assumption Log.
- `01_SQA_Planning/`: `SQA_Plan.md`, `Quality_Objectives_and_Acceptance_Criteria.xlsx`, `SQA_Roles_and_Responsibilities.xlsx`, `SQA_Review_and_Audit_Plan.md`, `SQA_Review_Checklists.xlsx`, `Review_Records/SUPPLEMENT_Code_and_DB_Review_2026-12-02.md`, `Nonconformance_Register.xlsx`.
- `02_Requirements_and_Design_Quality/`: `Requirements_Baseline_and_Change_History.xlsx`, `RTM_Master.xlsx`, các biên bản rà soát yêu cầu/thiết kế/kiến trúc.
- `03_QC_Test_Management/`: `Master_Test_Plan.md`, `Test_Case_Catalog.xlsx` (`TC-01`–`TC-49` + `TC-050`–`TC-069`), `Test_Execution_Register.xlsx`, `Defect_Register.xlsx` (`DEF-01`–`DEF-21`), `Retest_and_Regression_Matrix.xlsx`, `UAT_Reconciliation.xlsx` (`UAT-01`–`UAT-64`), `Test_Data_Catalog.xlsx`, `Environment_and_Configuration_Register.xlsx`, các báo cáo Security / Performance / Installation, và thư mục `Tools/` (Postman Collection, Draw.io Workflow, JMeter Plan Spec).
- `04_Metrics_and_Quality_Evaluation/`: `Quality_Metrics_Dictionary.xlsx`, `Quality_Metrics_Dashboard.xlsx`, `Quality_Evaluation_Report.md`, `Root_Cause_Analysis.xlsx`, `Corrective_and_Preventive_Action_Register.xlsx`.
- `05_Evidence/automated-test-results/`: Kết quả thô `console.log`, `results.json`, `junit.xml` từ lần chạy CLI ngày 2026-12-02 (`19/19 Pass, 0 Fail, 1 DB integration SKIP`).
- `06_Final_Audit/`: `Final_Documentation_Audit.md`, `Report_Readiness_Checklist.xlsx` (đủ 32 tiêu chí `qa-qc-test-completion.md`), `Open_Gaps_and_Limitations.xlsx`.
