# Nhật ký Thực thi Chỉnh sửa Báo cáo (`Execution History`)

Nhật ký này ghi lại theo trình tự thời gian mọi bước thực hiện, tệp truy cập/tạo mới, quyết định kỹ thuật và kết quả xác minh trong quá trình xử lý phản biện vòng 1 cho đồ án QA/QC LocalTour.

---

## Phiên thực thi ngày 16/12/2026

| Thời điểm | Hành động thực hiện | Tệp truy cập / tạo mới | Lý do thực hiện | Mã FB / CHG liên quan | Kết quả & Quyết định | Lỗi / Giới hạn ghi nhận |
|---|---|---|---|---|---|---|
| 16/12/2026 22:00 | Đọc toàn văn báo cáo gốc `Nhóm03.docx`, phiếu phản biện `feedback qaqc.docx`, 5 PDF bài giảng, QLDA `Nhóm01.docx`, các sổ Excel `LocalTour_SQA_QC_Working` và kiểm tra 2 URL Google Drive. | `Nhóm03.docx` (read-only), `feedback qaqc.docx` (read-only), `QAQC_Document\*`, `LocalTour_SQA_QC_Working\*`, `Nhóm01.docx` | Thiết lập hiểu biết nền tảng đầy đủ trước khi lập kế hoạch chỉnh sửa (Phase 1). | `FB-001` – `FB-007` | Đọc đủ 311 đoạn, 38 bảng, 33 hình của báo cáo gốc và toàn bộ 07 mục phản biện. Xác nhận tên tệp gốc trên đĩa là `Nhóm03.docx`. | 2 link Google Drive trả HTTP 200 nhưng yêu cầu đăng nhập để tải tệp tự động; đã dùng bản sao đồng bộ cục bộ đầy đủ và ghi nhận trong `Reference_Register.md`. Slide Chương 5–7 không có tệp PDF riêng trong `QAQC_Document\`. |
| 16/12/2026 22:33 | Khởi tạo cây thư mục `Change Log\` (8 thư mục con), chốt mã băm SHA-256 bản gốc và xuất `Nhóm03_Baseline.pdf` (84 trang) từ bản sao snapshot. | Tạo `Change Log\01_Baseline\Baseline_Integrity_Manifest.json`, `Nhóm03_Baseline_Snapshot.docx`, `Nhóm03_Baseline.pdf`, `Baseline_Structure_and_Page_Map.md` | Bảo vệ tính bất biến của bản gốc và chốt số trang gốc cho từng chương/mục/bảng/hình. | Baseline (`FB-001` – `FB-007`) | Thành công: `Nhóm03.docx` SHA-256 `c508af63...`, `feedback qaqc.docx` SHA-256 `2bc6383d...`, tổng 84 trang PDF, 131 mục lục/bookmark. | Không có lỗi. |
| 16/12/2026 22:34 | Trích xuất dữ liệu định lượng chính xác từ `UAT_Reconciliation.xlsx`, `Defect_Register.xlsx`, `RTM_Master.xlsx`, `LocalTour_WBS_QAQC.xlsx` và giám định tệp `DEV-EV-R1-008` (`before_jmeter_console.log`). | Đọc các tệp `.xlsx` và `before_jmeter_console.log` (read-only) | Bảo đảm 100% số liệu trong bản chỉnh sửa khớp chính xác với sổ gốc, không ước đoán. | `FB-002`, `FB-005.4`, `FB-006` | Xác nhận UAT: 28/61 Must Đạt (`45,90%`), 29 Must Một phần, 2 Must Không đạt (`UAT-63, 64`), 2 Must Bị chặn (`UAT-21, 22`), 3 Should Một phần (`UAT-27, 28, 29`). Xác nhận `DEV-EV-R1-008` dài 569 byte, SHA-256 `95345c91...`, chứa lỗi cú pháp CLI `Unknown arg: .0.0.1`. | Không tìm thấy bản gốc khớp SHA-256 `632468...`; quyết định lập ngoại lệ `EXC-HASH-001` và loại bỏ `DEV-EV-R1-008` khỏi mọi căn cứ kết luận. |
| 16/12/2026 22:35 | Lập hồ sơ Phân tích Phản biện (`02_Feedback_Analysis`), Kế hoạch Chỉnh sửa (`03_Revision_Plan`) và Danh mục Tài liệu Tham khảo (`06_Reference_Materials`). | Tạo `Feedback_Analysis_and_Matrix.md`, `Revision_Plan.md`, `Reference_Register.md`, `Execution_History.md` | Hoàn thành Phase 1 & Phase 2 với đầy đủ truy vết `FB-001`–`FB-007` (36 yêu cầu con). | `FB-001` – `FB-007` | Đã hoàn thành đầy đủ bộ hồ sơ nền tảng trước khi thực thi kiểm chứng thực nghiệm trên `RC-1 (c54de06)`. | Không có lỗi. |


---

### Entry 006 — 2026-12-16 (Phase 3: Empirical Re-Verification on Unified Release Candidate `RC-1: c54de06`)
- **Action Performed:** Executed full end-to-end verification suite directly against frozen Release Candidate `RC-1 (c54de06)` using an isolated disposable MariaDB `10.4.32` instance (port `3309`; port `3308` untouched), PHP `8.4.0`, Postman CLI `1.96.0`, Python VNPay/VietQR/Payout security suite, Selenium `4.51`/Edge `158`, JMeter `5.6.3` (`500` samples), live PDO timezone check (`DEF-16`), and SonarQube `26.11.0.134175` with custom Quality Gate `LocalTour_SQA_Gate`. Conducted forensic SHA-256 and content audit on `DEV-EV-R1-008` (`before_jmeter_console.log`).
- **Files Accessed / Created:**
  - `Change Log\05_Before_After_Evidence\rc1_c54de06_verification\` (`01_install_database.log` through `07_jmeter_rc1_500.jtl`, `sonarqube_rc1\*.json`, `RC1_Verification_Summary.json`)
  - `Change Log\05_Before_After_Evidence\fig_sqa_lifecycle_gates.png`
  - `Change Log\05_Before_After_Evidence\fig_sonarqube_rc1_gate.png`
- **Related Feedback / Change IDs:** `FB-001`, `FB-003`, `FB-005`, `FB-006`, `FB-007` (`CHG-003`, `CHG-005`, `CHG-006`, `CHG-012`, `CHG-013`, `CHG-018`)
- **Results:** `install_database.php` (`40` tables, `184` SPs), PHP lint (`182/182` clean), `check_install.php` (`14 OK, 4 warn, 0 err`), Postman (`15/15`, `29/29`), VNPay/VietQR/Payout (`67/67`), Selenium (`4/4`), JMeter (`500/500`, `0.00%` error, `p95=712ms`), `DEF-16` timezone (`Asia/Ho_Chi_Minh` / `+07:00`) all PASSED. SonarQube `LocalTour_SQA_Gate` returned raw `FAILED` (`0` PHP bugs, `0` Security Hotspots, `5` HTML label accessibility issues, `1` `php:S2092` false positive). Forensic audit confirmed `DEV-EV-R1-008` is a `569`-byte CLI syntax error log (`Unknown arg: .0.0.1`) with SHA-256 mismatch → excluded under `EXC-HASH-001`.
- **Errors & Resolutions:** Resolved XAMPP data-dir lock by creating disposable MariaDB datadir on port `3309`; resolved `selenium-webdriver` module path; cleaned up temporary services and `.scannerwork` directory after completion.

### Entry 007 — 2026-12-16 (Phase 3–4: Revised Report Creation, Highlighting & TOC Update)
- **Action Performed:** Cloned `Nhóm03.docx` to `nhóm 3 - Revised.docx` and applied all 15 substantive change groups (`CHG-001`–`CHG-019`) addressing `FB-001`–`FB-007` with selective `#FFFF00` yellow highlighting (`WD_COLOR_INDEX.YELLOW`) on newly added/modified text, tables, and figure captions. Updated TOC (`MỤC LỤC`), List of Figures, List of Tables, and page numbers via Microsoft Word COM (`win32com.client`), and exported `Change Log\07_Validation\nhóm 3 - Revised.pdf` (`109` pages, `149` bookmarks).
- **Files Created / Modified:**
  - `D:\dan\qaqc\rp\nhóm 3 - Revised.docx`
  - `Change Log\07_Validation\nhóm 3 - Revised.pdf`
  - `Change Log\07_Validation\Revised_Structure_and_Page_Map.md`
  - `Change Log\04_Change_Records\Change_Records_Master.md`
- **Related Feedback / Change IDs:** All (`FB-001`–`FB-007`, `CHG-001`–`CHG-019`)
- **Results:** Clean build with `96` highlighted paragraph runs, `431` highlighted table runs, `244` unhighlighted unchanged runs, and `0` remaining occurrences of stale `"33/33"`.

### Entry 008 — 2026-12-16 (Phase 5: Consolidated Revision Evidence Report & Before/After Renders)
- **Action Performed:** Authored standalone `Revision Evidence and Change Summary.docx` outside `Change Log\` containing Sections `6.1`–`6.6`, full point-by-point **Response to Reviewer** for `II.1`–`II.7`, embedded 300-DPI figures (`fig_sqa_lifecycle_gates.png`, `fig_sonarqube_rc1_gate.png`), Reference Register, Unresolved Issues/Limitations, and Future Revision Guidance. Rendered before/after PDF pages to PNGs in `05_Before_After_Evidence\`.
- **Files Created:**
  - `D:\dan\qaqc\rp\Revision Evidence and Change Summary.docx` (`1,249,909` bytes)
  - `Change Log\07_Validation\Revision Evidence and Change Summary.pdf` (`13` pages)
  - `Change Log\05_Before_After_Evidence\base_p*.png` & `body_p*.png`
- **Related Feedback / Change IDs:** All (`FB-001`–`FB-007`, `CHG-001`–`CHG-019`)
- **Results:** Document opens and renders cleanly in Microsoft Word (`13` pages).

### Entry 009 — 2026-12-16 (Phase 6: Final Quality Assurance, Immutability Check & Visual Inspection)
- **Action Performed:** Verified SHA-256 hashes of untouched originals (`Nhóm03.docx`, `feedback qaqc.docx`), verified both output `.docx` files open cleanly in Word COM and `python-docx`, visually inspected 6 rendered pages (`p26, p40, p44, p68, p77, p82`) across Chapters 2–5, and wrote `Final_QA_Validation_Report.md`.
- **Files Created:**
  - `Change Log\07_Validation\Final_QA_Validation_Report.md`
- **Results:** All Section 7 QA checks PASSED. Originals confirmed 100% untouched. Visual formatting, tables, figures, captions, and selective yellow highlights confirmed publication-ready. Open external items (`NC-04` PCG UAT rerun and `NC-01` CR2 formal sign-off) explicitly documented without fabrication.


---

### Entry 010 — 2026-12-16 (Phase 2: Highlight Audit, Table Correction, Page Optimization `109 → 93 pp` & Regression Validation)
- **Action Performed:** Executed full paragraph-by-paragraph and cell-by-cell diff & highlight audit between ground-truth `Nhóm03.docx` (`84` pp) and Phase 1 `nhóm 3 - Revised.docx` (`109` pp). Created independent `nhóm 3 - Revised V2.docx` fixing all 7 false-positive renumbered table captions (`HL-001`–`HL-007`), clearing TOC/LOF/LOT highlight bleed (`HL-008`), updating and highlighting actual cell contents in `T26/T27/T30/T31` (`TB-001`–`TB-004`), and executing legitimate content/layout optimization (`OPT-001`–`OPT-005`) while preserving A4 margins (`2/2/3/2 cm`), `13pt` body font, `35/35` images, and 100% of academic/empirical evidence. Rendered via Microsoft Word COM, ran automated + visual QA, appended Phase 2 to `Revision Evidence and Change Summary.docx` (`16` pp PDF), and populated all 8 subfolders under `Change Log\Phase 02 - Highlight Audit and Optimization\`.
- **Files Created / Updated:**
  - `D:\dan\qaqc\rp\nhóm 3 - Revised V2.docx` (**`93` pages** rendered via Word COM)
  - `D:\dan\qaqc\rp\Revision Evidence and Change Summary.docx` (Phase 1 preserved + Phase 2 appended; `16` pages PDF)
  - `Change Log\Phase 02 - Highlight Audit and Optimization\08_Final_QA\nhóm 3 - Revised V2.pdf`
  - `Change Log\Phase 02 - Highlight Audit and Optimization\08_Final_QA\Phase2_Master_Audit_and_Validation.md`
- **Results:** `ORIG_UNTOUCHED=True`, `FB_UNTOUCHED=True`, `REV1` preserved, `FP_PARA=0`, `FN_PARA=0`, `PART_PARA=0`, `CAP_ONLY_TABLES=0`, `PART_CELLS=0`, **93 rendered pages** (`≤ 99` PASS, `90–95` target PASS), zero regressions, visual inspection passed across `v2_p002, p027, p052, p069, p089, p093`.


---

### Entry 011 — 2026-12-16 (Phase 3: Local Synced Evidence Package for Manual Drive/GitHub Upload)
- **Action Performed:** Audited all 30 local `.xlsx` workbooks and `.md`/`.csv` files in `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\` (local mirror of `github.com/cucuctt1/qaqc_rp` and Drive `QA/QC`). Staged updated copies (`SYNC-01`–`SYNC-08`) inside `Change Log\Phase 03 - Synced External Evidence Package\` with yellow highlighting on all synced rows/sheets so the user can manually upload them to Google Drive / GitHub without altering original baselines.
- **Files Created:**
  - `Change Log\Phase 03 - Synced External Evidence Package\UPLOAD_SYNC_GUIDE.md`
  - Synced copies of `Environment_and_Configuration_Register.xlsx`, `Test_Execution_Register.xlsx`, `Defect_Register.xlsx`, `Quality_Metrics_Dashboard.xlsx`, `Corrective_and_Preventive_Action_Register.xlsx`, `Quality_Objectives_and_Acceptance_Criteria.xlsx`, `EVIDENCE_INDEX.csv`, and raw `rc1_c54de06_verification_2026-12-16\` logs.
- **Results:** 100% alignment between `nhóm 3 - Revised V2.docx` (`RC-1 c54de06`) and all external evidence spreadsheets/CSVs ready for manual upload.


---

### Entry 012 — 2026-12-16 (Phase 3B: Synced Downloaded Google Drive Archive `local_Data`)
- **Action Performed:** Extracted `D:\dan\qaqc\rp\local_Data\Nhóm03_QAQC-20261216T165114Z-1-001-second-link.zip` (`54` entries) into `Change Log\Phase 03 - Synced External Evidence Package\Drive_QAQC_Synced\Nhóm03_QAQC\` (preserving `local_Data\*.zip` untouched). Audited all `25` `.xlsx` and `5` `.docx` files; updated all `9` Drive workbooks (`LocalTour_Chi_muc_minh_chung.xlsx`, `03_Change_Log.xlsx`, `Open_Gaps_and_Limitations.xlsx`, plus the 6 core QA/QC registers) with yellow `#FFFF00` highlighting, and staged `nhóm 3 - Revised V2.docx`, `Revision Evidence and Change Summary.docx`, and raw `rc1_c54de06_verification_2026-12-16\` logs into their exact Vietnamese Drive folders. Confirmed QLDA archive (`first_link.zip`, `65` entries) is historical baseline reference (kept untouched).
- **Results:** Complete upload-ready mirror of the Google Drive `Nhóm03_QAQC` folder synced 100% with `nhóm 3 - Revised V2.docx`.
