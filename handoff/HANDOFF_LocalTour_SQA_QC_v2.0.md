# HANDOFF — LocalTour SQA/QC Report Revision (v2.0)

- **Date:** 2026-12-17
- **Branch:** `qaqc-revision-v2-2026-12-17` (Remote: https://github.com/cucuctt1/qaqc_rp.git)
- **Frozen Release Candidate Verified:** `RC-1` (`commit c54de06` on `D:\dan\LocalTour_Project`)
- **Final Report Deliverable:** `nhóm 3 - Revised V2.docx` (**93 rendered pages** in Microsoft Word COM, strictly ≤ 99 pages, 100% accurate `#FFFF00` yellow highlights)

---

## 1. Quick Orientation for the Next Agent (Start in `Change Log/`)

**Do NOT guess or re-derive history from scratch.** All working context, empirical verification logs, diff audits, highlight fixes, page optimizations, and execution history are permanently archived in **`Change Log/`**. Read these files in order:

1. **Chronological Execution History (Entries 001–012):**
   - `Change Log/08_Execution_History/Execution_History.md`
2. **Phase 1 — Feedback Analysis, Revision Plan & Empirical RC-1 Proof:**
   - `Change Log/01_Baseline/Baseline_Integrity_Manifest.json` (SHA-256 baseline hashes proving originals untouched)
   - `Change Log/02_Feedback_Analysis/Feedback_Analysis_and_Matrix.md` (`FB-001`–`FB-007`, 36 sub-requirements from `feedback qaqc.docx`)
   - `Change Log/03_Revision_Plan/Revision_Plan.md`
   - `Change Log/04_Change_Records/Change_Records_Master.md` (`CHG-001`–`CHG-019` + Deleted/Replaced Content Log)
   - `Change Log/05_Before_After_Evidence/rc1_c54de06_verification/RC1_Verification_Summary.json` (all raw RC-1 logs + SonarQube `LocalTour_SQA_Gate` JSONs)
   - `Change Log/06_Reference_Materials/Reference_Register.md` (`REF-01`–`REF-08`)
   - `Change Log/07_Validation/Final_QA_Validation_Report.md`
3. **Phase 2 — Highlight Audit, Table Correction & Page Optimization (`109 → 93` pp):**
   - `Change Log/Phase 02 - Highlight Audit and Optimization/08_Final_QA/Phase2_Master_Audit_and_Validation.md` (`HL-001`–`008`, `TB-001`–`004`, `OPT-001`–`005`, `REG-001`, `QA-001`)
   - `Change Log/Phase 02 - Highlight Audit and Optimization/07_Regression_Validation/V2_Automated_Verification.txt` (`FP_PARA=0 | FN_PARA=0 | PART_PARA=0 | CAP_ONLY_TABLES=0 | PART_CELLS=0`)
   - `Change Log/Phase 02 - Highlight Audit and Optimization/08_Final_QA/nhóm 3 - Revised V2.pdf` (`93` pages, `127` bookmarks)
4. **Phase 3 — Upload-Ready Synced External Evidence Package (Google Drive & GitHub):**
   - `Change Log/Phase 03 - Synced External Evidence Package/UPLOAD_SYNC_GUIDE.md`
   - `Change Log/Phase 03 - Synced External Evidence Package/LOCAL_DATA_ARCHIVE_MANIFEST.md` (SHA-256 manifest of the 2 removed `local_Data` zips, saving `71.72 MiB`)
   - `Change Log/Phase 03 - Synced External Evidence Package/Drive_QAQC_Synced/Nhóm03_QAQC/` (9 synced Drive Excel workbooks + V2 report + Evidence Summary + raw RC-1 logs)

---

## 2. Key Deliverables & External Links

### Local Deliverables (Root of `qaqc_rp`)
- **`Nhóm03.docx`** — Original ground-truth report (`84` pp, SHA-256 `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967`) — **NEVER modify**.
- **`feedback qaqc.docx`** — Original lecturer feedback (SHA-256 `2bc6383d2c50fe2c06e99b12608b69052e367c1ae7ac7427a4c1577b87b7b9d8`) — **NEVER modify**.
- **`nhóm 3 - Revised.docx`** — Phase 1 revision (`109` pp) — **Preserved**.
- **`nhóm 3 - Revised V2.docx`** — **Final Phase 2 submission report (`93` pp)** with 100% accurate yellow `#FFFF00` highlights, zero false positives/negatives, zero caption-only table highlights, preserved A4 margins (`2/2/3/2 cm`), `13pt` body font, and `35/35` images.
- **`Revision Evidence and Change Summary.docx`** — Standalone consolidated evidence & point-by-point **Response to Reviewer** covering both Phase 1 and Phase 2 (`16` pp PDF).

### External Reference Links
- **GitHub Repository:** https://github.com/cucuctt1/qaqc_rp
- **Google Drive — QLDA (Baseline Reference, Read-Only):** https://drive.google.com/drive/folders/1isVrprqH9bm_Gq929d-5iYLcunXm8hK1
- **Google Drive — QA/QC (Target for Manual Upload):** https://drive.google.com/drive/folders/1OFfPSZC3aw4meaTRLXw9ZIcqFNHpD3L6
- **Trello Board:** https://trello.com/b/H8fS0eo4/qaqc

---

## 3. Verified Ground-Truth Metrics (`RC-1: c54de06`, 2026-12-16)

**Never contradict or fabricate over these verified numbers:**
- **Release Candidate:** `RC-1` (`c54de06`): `0` PHP logic differences vs. Alwaysdata demo (`bc503d7`); `2` static contact-email HTML lines vs. `c3859d5`.
- **Clean Install & Lint:** `install_database.php` (`42` SQL → `40` tables, `184` SPs, `32` tours / `29` published, `242` active schedules on isolated MariaDB `10.4.32` port `3309`); PHP `8.4.0` lint (`182/182`, `0` errors); `check_install.php` (`14 OK, 4 warn, 0 err`).
- **Automated Suites on RC-1:** Postman CLI (`15/15` req, `29/29` assertions, Avg `34 ms`); VNPay/VietQR/Payout (`67/67` checks); Selenium/Edge `158` (`4/4` smoke); JMeter `5.6.3` (`500/500`, `0.00%` error, Avg `414.29 ms`, `p95 = 712 ms`, local loopback scope); PDO timezone (`php_tz=Asia/Ho_Chi_Minh`, `db_tz=+07:00`).
- **SonarQube `26.11` (`LocalTour_SQA_Gate`, `22,331` ncloc):** Raw status **`FAILED`** (`2/6 OK`: Maintainability `A` [10m], Duplication `0.7%`; `4/6 ERROR`: `5` HTML `Web:InputWithoutLabelCheck` [Rel `C`], `1` false-positive `php:S2092` at `core/Auth.php:29` [Sec `B`]; `0` PHP bugs, `0` Security Hotspots).
- **UAT (`UAT_Reconciliation.xlsx`, PCG 19/11):** `28/61 Must Đạt` (`45.90%`), `28/64 total` (`43.75%`), `33 Must` unconfirmed (`29` Một phần, `2` Không đạt `UAT-63/64`, `2` Bị chặn `UAT-21/22`). **`QO-02` remains `Chưa đạt`**.
- **Defects & CoQ:** `21` real defects (`0.94 defects/KLOC`, avg internal turnaround `0.14` days, median `0` days) strictly separated from `12` seeded training defects (`TRN-DEF-001`–`012`). QLDA Effort Log = `202.2h` actual vs `190.0h` planned (`+6.42%`); QA/QC WBS estimate = `51.0h` (labeled estimate).
- **Forensic Exclusion (`EXC-HASH-001`):** `DEV-EV-R1-008` (`before_jmeter_console.log`, `569` bytes, CLI syntax error `Unknown arg: .0.0.1`, SHA-256 mismatch) is formally excluded from all evidentiary bases.

---

## 4. Open External Actions (Cannot Be Automated / Fabricated)

1. **Manual Upload to Google Drive (`QA/QC`):** Follow `Change Log/Phase 03 - Synced External Evidence Package/UPLOAD_SYNC_GUIDE.md` to replace the 9 updated `.xlsx` files and upload `nhóm 3 - Revised V2.docx`, `Revision Evidence and Change Summary.docx`, and `rc1_c54de06_verification_2026-12-16/`.
2. **`NC-04` (PCG UAT Rerun):** Requires an actual second UAT session with external reviewers (PCG) to verify the `33` unconfirmed Must cases before closing `QO-02`.
3. **`NC-01` (CR2 Formal Sign-Off):** Requires human sponsor/lecturer signature approving `CR2`.
4. **Hard Operational Rule:** Never touch MySQL port `3308` and never overwrite `Nhóm03.docx` or `feedback qaqc.docx`.
