# Final Quality Assurance & Visual Validation Report

- **Validation Date:** 2026-12-16
- **Report Under Review:** `nhóm 3 - Revised.docx` (cloned from `Nhóm03.docx`)
- **Consolidated Evidence Report:** `Revision Evidence and Change Summary.docx`
- **Lecturer Feedback Source:** `feedback qaqc.docx` (Verdict Round 1: `CHƯA PASS – MAJOR REVISION`, 07 mandatory revision areas `II.1`–`II.7`)
- **Verified Release Candidate:** `RC-1` (`c54de06` on `D:\dan\LocalTour_Project`)

---

## 1. Original File Immutability Verification (SHA-256)

| File | Baseline SHA-256 | Post-Revision SHA-256 | Size (bytes) | Status |
|---|---|---|---|---|
| `D:\dan\qaqc\rp\Nhóm03.docx` | `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967` | `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967` | 3,649,006 | **PASS (Untouched)** |
| `D:\dan\qaqc\rp\feedback qaqc.docx` | `2bc6383d2c50fe2c06e99b12608b69052e367c1ae7ac7427a4c1577b87b7b9d8` | `2bc6383d2c50fe2c06e99b12608b69052e367c1ae7ac7427a4c1577b87b7b9d8` | 22,246 | **PASS (Untouched)** |

---

## 2. Structural, Highlighting & Content Integrity Checks

| QA Check Item | Method | Result | Status |
|---|---|---|---|
| Revised report opens cleanly in Microsoft Word & `python-docx` | Word COM (`win32com.client`) + `python-docx` | Opens with 0 errors; exported to `109`-page PDF (`149` bookmarks) | **PASS** |
| Consolidated evidence report opens cleanly in Microsoft Word & `python-docx` | Word COM + `python-docx` | Opens with 0 errors (`1,249,909` bytes); exported to `13`-page PDF | **PASS** |
| Yellow highlighting (`#FFFF00`) applied strictly to added/modified content | Automated XML run audit + visual PDF check | `96` highlighted paragraph runs, `431` highlighted table runs; `244` unchanged runs remain unhighlighted | **PASS** |
| Stale `"33/33"` Must-UAT contradiction eliminated | Full-document XML text scan (`paragraphs` + `tables`) | `0` occurrences remaining (`HAS_33_33 = False`); reconciled to `28/61 Must (45.90%)` and `28/64 total (43.75%)` | **PASS** |
| Table of Contents, List of Figures, List of Tables, and Page Numbers updated | Word COM `Fields.Update()` + `TablesOfContents.Update()` + `TablesOfFigures.Update()` | All headings, captions, and page numbers synchronized across `109` pages | **PASS** |
| Deleted / replaced content formally logged | Audit of `Change Log\04_Change_Records\Change_Records_Master.md` | Every removed/replaced passage logged with original text and reason | **PASS** |
| Every lecturer feedback item mapped with verifiable status | Audit of `FB-001`–`FB-007` across `Feedback_Analysis_and_Matrix.md` and `Revision Evidence and Change Summary.docx` | `6/7` **Resolved**, `1/7` (`FB-004`, dependent on external PCG UAT rerun `NC-04` and CR2 formal sign-off `NC-01`) **Substantially Resolved — Open External Action** | **PASS** |
| No fabricated data, screenshots, or false claims | Cross-check against raw logs in `Change Log\05_Before_After_Evidence\rc1_c54de06_verification\` | 100% empirical: `QO-02` kept `Chưa đạt`, SonarQube `LocalTour_SQA_Gate` kept raw `FAILED` (`0` PHP bugs after triage), `DEV-EV-R1-008` excluded under `EXC-HASH-001`, CoQ estimates separated from actual Effort Log (`202.2h`) | **PASS** |
| Original report formatting preserved | Visual inspection of rendered pages | Original Times New Roman font, margins, headers/footers, black-and-white table styles, and section numbering preserved | **PASS** |

---

## 3. Visual Inspection Results (Rendered PDF Pages)

Six representative pages spanning all major revised chapters (Chapters 2, 3, 4, and 5) were rendered from `Change Log\07_Validation\nhóm 3 - Revised.pdf` at high resolution and visually inspected:

1. **`body_p026_ch23_sqa_diagram.png` (Chapter 2.3 — SQA/QC Lifecycle & Quality Gates `G1`–`G5`):**
   - 300-DPI diagram `fig_sqa_lifecycle_gates.png` renders sharply within page margins; caption highlighted in yellow; surrounding unchanged text remains unhighlighted; zero text clipping.
2. **`body_p040_ch323_sonar_gate.png` (Chapter 3.2.3 — SonarQube `LocalTour_SQA_Gate` on `RC-1`):**
   - 300-DPI figure `fig_sonarqube_rc1_gate.png` renders crisply with full metrics (`22,331 ncloc`, `0 PHP bugs`, `5` HTML label items, `1` `php:S2092` false positive, `0.7%` duplication, `A` maintainability); yellow highlighting accurately scopes added commentary.
3. **`body_p044_ch326_scm.png` (Chapter 3.2.6 — SCM, Release Candidate `RC-1` Freeze & `EXC-HASH-001`):**
   - Clean black-and-white reconciliation tables with zero column truncation; SHA-256 hashes wrap cleanly inside cells; yellow highlighting applied strictly to new rows/paragraphs.
4. **`body_p068_ch44_uat_crossmap.png` (Chapter 4.4 — UAT Cross-Map & `QO-02` Reconciliation):**
   - Clean layout showing exact `28/61 Must (45.90%)` and `28/64 total (43.75%)` breakdown; no broken borders or orphaned headings.
5. **`body_p077_ch511_coq.png` (Chapter 5.1.1 — Cost of Quality 4-Component Table):**
   - Table `Bảng 5.3` renders with clean black-and-white borders, clear separation between recorded Effort Log (`202.2h` actual vs `190.0h` planned) and WBS QA/QC estimates (`51.0h`), and properly aligned footer (`77`).
6. **`body_p082_ch521_def16_loop.png` (Chapter 5.2.1 — 5-Step Closed-Loop Improvement `DEF-16 / RCA-02 / CAPA-02`):**
   - Table `Bảng 5.6` fits cleanly on one page with crisp margins, yellow highlighting on all new cells, and properly aligned footer (`82`).

---

## 4. Empirical Verification Suite Summary (`RC-1: c54de06`)

All raw execution outputs are archived in `Change Log\05_Before_After_Evidence\rc1_c54de06_verification\`:

- **Database Clean Install (`01_install_database.log`):** `42` SQL scripts → `40` tables, `184` stored procedures, `32` tours (`29` published), `242` active schedules on isolated MariaDB `10.4.32` (port `3309`) — **PASS**.
- **PHP `8.4.0` Syntax Lint (`02_php_lint.log`):** `182/182` PHP files, `0` syntax errors — **PASS**.
- **Environment Check (`03_check_install.log`):** `14 OK, 4 cảnh báo, 0 lỗi` — **PASS**.
- **Postman CLI `1.96.0` (`04_postman_rc1.log`):** `15/15` requests, `29/29` assertions, `0` failed, avg `34 ms` — **PASS**.
- **VNPay / VietQR / Payout Security Suite (`05_vnpay_callbacks_rc1.log`):** `67/67` checks, `0` failed — **PASS**.
- **Selenium WebDriver `4.51` / Edge `158` (`06_selenium_smoke_rc1.log`):** `4/4` smoke checks (`SEL-01`–`SEL-04`, `/admin` redirect `87 ms`), `0` failed — **PASS**.
- **JMeter `5.6.3` Mixed Workload (`07_jmeter_rc1_500.jtl`):** `500/500` samples, `0.00%` error, `Avg = 414.29 ms`, `p95 = 712 ms`, `p99 = 768 ms`, `Throughput = 34.10 req/s` (local loopback scope) — **PASS**.
- **Live PDO Timezone Sync (`DEF-16`):** `php_tz = Asia/Ho_Chi_Minh`, `db_tz = +07:00` — **PASS**.
- **SonarQube `26.11.0.134175` (`LocalTour_SQA_Gate`):** Raw Gate **`FAILED`** (`2/6 OK`, `4/6 ERROR` driven by `5` HTML `Web:InputWithoutLabelCheck` and `1` false-positive `php:S2092` at `core/Auth.php:29`; `0` PHP bugs, `0` Security Hotspots, `0.7%` duplication, Maintainability `A`) — **Transparently Reported & Triaged**.
- **Forensic Audit (`DEV-EV-R1-008`):** Confirmed `569`-byte CLI syntax error log (`Unknown arg: .0.0.1`, SHA-256 mismatch) → Formally excluded under **`EXC-HASH-001`**.

---

## 5. Final Sign-Off

All deliverables required by Section 8 of the task specification are present, verified, and ready for lecturer review:

- `D:\dan\qaqc\rp\Nhóm03.docx` (Original — untouched)
- `D:\dan\qaqc\rp\feedback qaqc.docx` (Original lecturer feedback — untouched)
- `D:\dan\qaqc\rp\nhóm 3 - Revised.docx` (Revised report with selective `#FFFF00` yellow highlights & updated TOC)
- `D:\dan\qaqc\rp\Revision Evidence and Change Summary.docx` (Standalone consolidated evidence & Response-to-Reviewer report)
- `D:\dan\qaqc\rp\Change Log\` (All 8 audit subfolders populated)
