# Manual Upload & Sync Guide — External Drive & GitHub Evidence Package

- **Created:** 2026-12-16
- **Synced With:** `nhóm 3 - Revised V2.docx` (`93` pages) & frozen Release Candidate **`RC-1 (c54de06)`**
- **Location:** `D:\dan\qaqc\rp\Change Log\Phase 03 - Synced External Evidence Package\`
- **Note:** All original baseline files in `LocalTour_SQA_QC_Working\` remain untouched. Every added/updated row or sheet in the Excel files below is highlighted in yellow (`#FFFF00`) for immediate reviewer traceability.

---

## Files Ready for Manual Upload to Google Drive (`QA/QC`) & GitHub (`cucuctt1/qaqc_rp`)

| Sync ID | File / Folder in This Package | Target Path on Drive / GitHub | Exact Changes Synced |
|---|---|---|---|
| `SYNC-01` | `LocalTour_SQA_QC_Working\03_QC_Test_Management\Environment_and_Configuration_Register.xlsx` | `03_QC_Test_Management/` | Added row `ENV-RC1` (`c54de06`, PHP `8.4.0`, MariaDB `10.4.32` port `3309`, SonarQube `26.11.0.134175`, Edge `158`). |
| `SYNC-02` | `LocalTour_SQA_QC_Working\03_QC_Test_Management\Test_Execution_Register.xlsx` | `03_QC_Test_Management/` | Added sheet `RC1_Verification_2026-12-16` with all 9 empirical runs (`RC1-01`–`RC1-09`: `install_database`, PHP lint `182/182`, `check_install`, Postman `29/29`, VNPay/VietQR/Payout `67/67`, Selenium `4/4`, JMeter `500/500`, PDO timezone, SonarQube `LocalTour_SQA_Gate`). |
| `SYNC-03` | `LocalTour_SQA_QC_Working\03_QC_Test_Management\Defect_Register.xlsx` | `03_QC_Test_Management/` | Updated `DEF-16` with live `16/12/2026` RC-1 PDO timezone verification (`php_tz=Asia/Ho_Chi_Minh, db_tz=+07:00`) + added `SUMMARY-RC1` row separating `21` real defects (`0.94/KLOC`, avg `0.14` days) from `12` seeded training defects. |
| `SYNC-04` | `LocalTour_SQA_QC_Working\04_Metrics_and_Quality_Evaluation\Quality_Metrics_Dashboard.xlsx` | `04_Metrics_and_Quality_Evaluation/` | Added sheet `RC1_Metrics_and_CoQ_2026-12-16` with Process Metrics, Product Metrics (`22,331` ncloc, `LocalTour_SQA_Gate`, JMeter `p95=712 ms`, UAT `28/61 Must = 45.90%`), and CoQ (`202.2h` actual Effort Log vs `51.0h` WBS QA/QC estimate). |
| `SYNC-05` | `LocalTour_SQA_QC_Working\04_Metrics_and_Quality_Evaluation\Corrective_and_Preventive_Action_Register.xlsx` | `04_Metrics_and_Quality_Evaluation/` | Updated `CAPA-02` (`DEF-16`) to `Closed (Verified End-to-End on RC-1)` + added `EXC-HASH-001` (`DEV-EV-R1-008` excluded & replaced). |
| `SYNC-06` | `LocalTour_SQA_QC_Working\01_SQA_Planning\Quality_Objectives_and_Acceptance_Criteria.xlsx` | `01_SQA_Planning/` | Synced `QO-02` (`Chưa đạt` — `28/61 Must = 45.90%`, removed stale `33/33`) and `QO-04/05/06` with `16/12/2026` RC-1 verification. |
| `SYNC-07` | `LocalTour_SQA_QC_Working\07_Training_Repair_Cycle\ROUND_01\DEV_Fix_Notes\EVIDENCE_INDEX.csv` | `07_Training_Repair_Cycle/ROUND_01/DEV_Fix_Notes/` | Annotated `DEV-EV-R1-008` (`before_jmeter_console.log`) as `EXCLUDED (EXC-HASH-001)` with forensic SHA-256 mismatch & CLI error details. |
| `SYNC-08` | `LocalTour_SQA_QC_Working\05_Evidence\rc1_c54de06_verification_2026-12-16\` | `05_Evidence/` | Full raw RC-1 logs (`01_install_database.log`–`07_jmeter_rc1_500.jtl`, `sonarqube_rc1/*.json`, `RC1_Verification_Summary.json`). |

## Main Report Files to Upload to Your Submission Folder
1. `D:\dan\qaqc\rp\nhóm 3 - Revised V2.docx` (`93` pages — Final revised report with accurate yellow highlights)
2. `D:\dan\qaqc\rp\Revision Evidence and Change Summary.docx` (Consolidated Phase 1 + Phase 2 evidence & Response to Reviewer)
3. `D:\dan\qaqc\rp\Change Log\` (Complete audit trail)

## Note on Google Drive Access
Unauthenticated direct pull from Google Drive folders (`1isVrprqH9bm_Gq929d-5iYLcunXm8hK1` and `1OFfPSZC3aw4meaTRLXw9ZIcqFNHpD3L6`) redirects to Google sign-in; all synced files above were prepared from your authoritative local repository mirror (`D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\`, remote `github.com/cucuctt1/qaqc_rp.git`).


---

## Synced Directly From Your Downloaded Google Drive Archive (`local_Data`)

Extracted & synced into **`Drive_QAQC_Synced\Nhóm03_QAQC\`** (matching your exact Google Drive `QA/QC` folder hierarchy; original `.zip` files in `local_Data\` remain untouched):

| Exact Google Drive Path (`Nhóm03_QAQC/...`) | What Was Updated (Highlighted Yellow `#FFFF00`) |
|---|---|
| `LocalTour_Chi_muc_minh_chung.xlsx` | Marked `DEV-EV-R1-008` (`Danh mục tệp!R585`) as **`EXCLUDED (EXC-HASH-001)`** with SHA-256 mismatch & CLI error note. |
| `Điều phối và kế hoạch\Quality_Objectives_and_Acceptance_Criteria.xlsx` | Synced `QO-02` (`Chưa đạt` — `28/61 Must = 45,90%`) and `QO-04/05/06` to `RC-1 (16/12/2026)`. |
| `Điều phối và kế hoạch\03_Change_Log.xlsx` | Appended **`CHG-R2-01`** (`2026-12-16` RC-1 freeze, empirical re-verification, `EXC-HASH-001`, V2 `93` pages). |
| `QC - Kiểm thử, lỗi và UAT\Environment_and_Configuration_Register.xlsx` | Added **`ENV-RC1 (c54de06)`** (`16/12/2026`). |
| `QC - Kiểm thử, lỗi và UAT\Test_Execution_Register.xlsx` | Added sheet **`RC1_Verification_2026-12-16`** (all 9 empirical RC-1 runs `RC1-01`–`RC1-09`). |
| `QC - Kiểm thử, lỗi và UAT\Defect_Register.xlsx` | Updated `DEF-16` with live `16/12` RC-1 PDO check + added `SUMMARY-RC1` (`21` real defects vs `12` training defects). |
| `Đánh giá và cải tiến\Quality_Metrics_Dashboard.xlsx` | Added sheet **`RC1_Metrics_and_CoQ_2026-12-16`** (Process/Product metrics + CoQ `202.2h` actual vs `51.0h` WBS estimate). |
| `Đánh giá và cải tiến\Corrective_and_Preventive_Action_Register.xlsx` | Updated `CAPA-02` (`Closed — Verified End-to-End on RC-1`) + added **`EXC-HASH-001`**. |
| `Đánh giá và cải tiến\Open_Gaps_and_Limitations.xlsx` | Added **`GAP-RC1-SONAR`** documenting raw `LocalTour_SQA_Gate` `FAILED` (`0` PHP bugs, `5` HTML labels, `1` FP). |
| `Báo cáo Word và Slide\nhóm 3 - Revised V2.docx` & `Revision Evidence and Change Summary.docx` | Ready-to-upload final V2 report (`93` pages) and consolidated Phase 1+2 evidence summary. |
| `Lưu trữ minh chứng và bản cũ\rc1_c54de06_verification_2026-12-16\` | Complete raw RC-1 verification logs & SonarQube JSONs. |

*Note on `Nhóm01_Quản Lí Dự Án CNTT` (First Link / QLDA):* Historical QLDA project management records (`65` entries) are read-only baseline reference materials and should **not** be retroactively altered.
