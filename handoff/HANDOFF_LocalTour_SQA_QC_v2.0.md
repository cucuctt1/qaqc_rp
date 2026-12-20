# HANDOFF — LocalTour SQA/QC Report Revision & Pre-Submission V3 Roadmap (v2.0)

- **Date:** 2026-12-17
- **Active Branch:** `qaqc-revision-v2-2026-12-17` (Remote: https://github.com/cucuctt1/qaqc_rp.git)
- **Current Report Deliverable:** `nhóm 3 - Revised V2.docx` (**93 rendered pages** in Microsoft Word COM, strictly ≤ 99 pages)
- **Independent Pre-Submission Review:** `review_nhom3.md` (root of `qaqc_rp`) — **MUST READ FIRST for Next Task (V3 Polish)**
- **Frozen Release Candidate Verified:** `RC-1` (`commit c54de06` on `D:\dan\LocalTour_Project`)

---

## 1. Quick Orientation for the Next Agent (Start Here)

**Do NOT re-derive history from scratch.** All working context, empirical verification logs, diff audits, highlight fixes, page optimizations, and execution history are permanently archived in **`Change Log/`**, and the exact remaining consistency fixes are itemized in **`review_nhom3.md`**.

Read in this exact order:
1. **`review_nhom3.md`** — Independent pre-submission audit of `nhóm 3 - Revised V2.docx` listing the 5 prioritized consistency/traceability fixes needed before final Round 2 submission.
2. **`Change Log/08_Execution_History/Execution_History.md`** — Chronological log of all work (Entries 001–012).
3. **Phase 1 Audit Trail (Baseline, Feedback & Empirical RC-1 Proof):**
   - `Change Log/01_Baseline/Baseline_Integrity_Manifest.json` (SHA-256 baseline hashes proving originals untouched)
   - `Change Log/02_Feedback_Analysis/Feedback_Analysis_and_Matrix.md` (`FB-001`–`FB-007`, 36 sub-requirements from `feedback qaqc.docx`)
   - `Change Log/03_Revision_Plan/Revision_Plan.md`
   - `Change Log/04_Change_Records/Change_Records_Master.md` (`CHG-001`–`CHG-019` + Deleted/Replaced Content Log)
   - `Change Log/05_Before_After_Evidence/rc1_c54de06_verification/RC1_Verification_Summary.json` (raw RC-1 logs + SonarQube `LocalTour_SQA_Gate` JSONs)
   - `Change Log/06_Reference_Materials/Reference_Register.md` (`REF-01`–`REF-08`)
   - `Change Log/07_Validation/Final_QA_Validation_Report.md`
4. **Phase 2 Audit Trail (Highlight Audit, Table Correction & Page Optimization `109 → 93` pp):**
   - `Change Log/Phase 02 - Highlight Audit and Optimization/08_Final_QA/Phase2_Master_Audit_and_Validation.md` (`HL-001`–`008`, `TB-001`–`004`, `OPT-001`–`005`, `REG-001`, `QA-001`)
   - `Change Log/Phase 02 - Highlight Audit and Optimization/07_Regression_Validation/V2_Automated_Verification.txt` (`FP_PARA=0 | FN_PARA=0 | PART_PARA=0 | CAP_ONLY_TABLES=0 | PART_CELLS=0`)
   - `Change Log/Phase 02 - Highlight Audit and Optimization/08_Final_QA/nhóm 3 - Revised V2.pdf` (`93` pages, `127` bookmarks)
5. **Phase 3 Audit Trail (Synced External Drive & GitHub Package):**
   - `Change Log/Phase 03 - Synced External Evidence Package/UPLOAD_SYNC_GUIDE.md`
   - `Change Log/Phase 03 - Synced External Evidence Package/LOCAL_DATA_ARCHIVE_MANIFEST.md` (SHA-256 manifest of the 2 removed `local_Data` zips, saving `71.72 MiB`)
   - `Change Log/Phase 03 - Synced External Evidence Package/Drive_QAQC_Synced/Nhóm03_QAQC/` (9 synced Drive Excel workbooks + V2 report + Evidence Summary + raw RC-1 logs)

---

## 2. Immediate Next Task — Resolve `review_nhom3.md` Findings (Phase 4 / V3 Polish)

The independent audit in **`review_nhom3.md`** confirms that all 7 mandatory lecturer feedback items are addressed in substance, `QO-02` should remain `Chưa đạt`, and SonarQube raw `FAILED` should remain honest — **but** identifies specific cross-table/cross-section inconsistencies that should be fixed cleanly before final submission (while keeping the report **≤ 99 pages**, ideally **90–95 pages**):

| Priority | Action Required (from `review_nhom3.md`) | Exact Files / Sections to Fix |
|---|---|---|
| **P1** | **Reconcile RTM, FR/US & UAT Cross-Map** | Fix FR mismatches across `Bảng 3.5`, `Bảng 4.3`, `Bảng 4.10` (`TC-09–12` vs `FR-17`/`FR-10–12`/`FR-09–12`; `TC-08` vs `FR-14`/`FR-09`); fix `Bảng 4.10` heading ("11 nhóm" vs 10 groups + total) & cover all `46` FR/NFR + US IDs strictly against `SRS v1.2` and `RTM_Master.xlsx`; link all `31` partial UAT cases in `Phụ lục B` to `UAT_Reconciliation.xlsx`; mark "thiếu khóa sandbox" for `UAT-21/22` in `Bảng 5.4` as a hypothesis unless backed by PCG log. |
| **P2** | **Unify `G1`–`G5` & `NC-01`–`NC-04` Identity** | Align `Hình 2.1` and `Bảng 2.4` on `G4`/`G5` definitions, dates, and Sprint 7 placement (unmerge Sprint 3–5 or add sub-rows); align `Mục 3.1` (4 goals) vs `Bảng 3.11` (3 goals). **Fix `NC-03` clash:** check `Nonconformance_Register.xlsx` so `NC-03` has ONE single identity across `Bảng 3.4`, `Hình 2.1`, `Bảng 3.8`, `Bảng 5.4`, `Bảng 5.7` (separate S6-05 Machine #1 checklist gap from RTM formula fix `a15876a`); align NC closure rate (`2/4` vs `0/4`) with verified closure records. |
| **P3** | **Separate Historical Runs from RC-1 (`16/12`) & Fix Stale Cross-Refs** | Clarify `Mục 4.2.1`/`Bảng 4.3` scope (exact TC coverage vs 15 API / 29 assertions / 4 smoke); add `19/19` unit/static & `10/10` DB `TC-069` to `Bảng 4.11` if cited for `QO-07`; update `Mục 5.4` cutoff from `03/12` to `16/12`; explicitly label `Hình 4.1` (`p95 = 487.90 ms`) and `Hình 4.2` (`6/6` smoke) as historical baseline screenshots distinct from RC-1 `16/12` (`p95 = 712 ms`, `4/4` smoke, noting the +46.5% loopback variance). Fix 4 stale cross-references: `Mục 3.3.2` (`Bảng 3.9 → 3.10`), `Mục 3.3.3` (`Bảng 3.10 → 3.11`), end of `Mục 5.2` (`Bảng 5.3 → 5.7`), `Hình D.9` (`Bảng 4.4 → 4.5`). |
| **P4** | **Tighten SCM (`Bảng 3.8`), Metrics (`Bảng 2.7–2.8`), CoQ (`Bảng 5.3–5.4`), CMMI/ISO (`Bảng 5.5`), Roles (`Bảng 2.5`) & Conclusion** | Align `Bảng 3.8` 1-to-1 with the 7 mandatory SCM headings (`CM Plan`, `CI`, `Change Control`, `Version Control`, `Release Management`, `Configuration Audit`, `Document Control`). Verify `0.14` days turnaround arithmetic against `Defect_Register.xlsx` (`2/18≈0.11`, `3/18≈0.17`, or `3/21≈0.14`); rename `0.94/KLOC` to cumulative detected defects per RC-1 reference KLOC; fix `Tuân thủ quy trình SQA` actual value; fix CoQ `202.2 − 190 = +12.2h` double-counting & label estimated rework clearly; split CMMI vs ISO columns in `Bảng 5.5` (use defined self-assessment labels instead of `"Mức 2 / Mức 2–3"`); split QA vs QC in `Bảng 2.5`; soften `Kết luận` wording per `review_nhom3.md` lines 28–30. |
| **P5** | **Submission Links & Final Verification** | Replace local Windows path `D:\dan\LocalTour_Project` in `Bảng 5.6` with clickable GitHub commit link; add RC-1 `16/12` section to `Phụ lục G`; verify end-to-end traceability for `UAT-21`, `DEF-16`, and `NC-03` across Report + `Revision Evidence and Change Summary.docx` + synced Drive files; re-render via Word COM (`≤ 99` pp) and re-run highlight verification. |

---

## 3. Deliverables & External Links

### Local Deliverables (Root of `qaqc_rp`)
- **`Nhóm03.docx`** — Original ground-truth report (`84` pp, SHA-256 `c508af636b23cb07f54e48aab3ecdb40a912fa6a2351012a2b05df2f5dfcf967`) — **NEVER modify**.
- **`feedback qaqc.docx`** — Original lecturer feedback (SHA-256 `2bc6383d2c50fe2c06e99b12608b69052e367c1ae7ac7427a4c1577b87b7b9d8`) — **NEVER modify**.
- **`review_nhom3.md`** — Independent pre-submission review of V2 (roadmap for V3 polish).
- **`nhóm 3 - Revised.docx`** — Phase 1 revision (`109` pp) — **Preserved**.
- **`nhóm 3 - Revised V2.docx`** — Phase 2 revision (`93` pp, `0` FP/FN/caption-only highlights).
- **`Revision Evidence and Change Summary.docx`** — Standalone consolidated evidence & **Response to Reviewer** (Phase 1 + Phase 2, `16` pp PDF).

### External Links
- **GitHub Repository:** https://github.com/cucuctt1/qaqc_rp
- **PR / Branch:** https://github.com/cucuctt1/qaqc_rp/pull/new/qaqc-revision-v2-2026-12-17
- **Google Drive — QLDA (Read-Only Baseline):** https://drive.google.com/drive/folders/1isVrprqH9bm_Gq929d-5iYLcunXm8hK1
- **Google Drive — QA/QC (Target for Manual Upload):** https://drive.google.com/drive/folders/1OFfPSZC3aw4meaTRLXw9ZIcqFNHpD3L6
- **Trello Board:** https://trello.com/b/H8fS0eo4/qaqc

---

## 4. Verified Ground-Truth Metrics (`RC-1: c54de06`, 2026-12-16) & Hard Constraints

- **Release Candidate:** `RC-1` (`c54de06`): `0` PHP logic diff vs. Alwaysdata demo (`bc503d7`); `2` static contact-email HTML lines vs. `c3859d5`.
- **Automated Suites on RC-1:** `install_database.php` (`42` SQL → `40` tables, `184` SPs, `32` tours / `29` published, `242` schedules on isolated MariaDB `10.4.32` port `3309`); PHP `8.4.0` lint (`182/182`, `0` errors); `check_install.php` (`14 OK, 4 warn, 0 err`); Postman CLI (`15/15` req, `29/29` assertions, Avg `34 ms`); VNPay/VietQR/Payout (`67/67`); Selenium/Edge `158` (`4/4` smoke); JMeter `5.6.3` (`500/500`, `0.00%` error, Avg `414.29 ms`, `p95 = 712 ms`, loopback scope); PDO timezone (`php_tz=Asia/Ho_Chi_Minh`, `db_tz=+07:00`).
- **SonarQube `26.11` (`LocalTour_SQA_Gate`, `22,331` ncloc):** Raw status **`FAILED`** (`2/6 OK`: Maintainability `A` [10m], Dup `0.7%`; `4/6 ERROR`: `5` HTML `Web:InputWithoutLabelCheck` [Rel `C`], `1` `php:S2092` at `core/Auth.php:29` [Sec `B`]; `0` PHP bugs, `0` Security Hotspots).
- **UAT (`UAT_Reconciliation.xlsx`, PCG 19/11):** `28/61 Must Đạt` (`45.90%`), `28/64 total` (`43.75%`), `33 Must` unconfirmed (`29` Một phần, `2` Không đạt `UAT-63/64`, `2` Bị chặn `UAT-21/22`). **`QO-02` remains `Chưa đạt`**.
- **Forensic Exclusion (`EXC-HASH-001`):** `DEV-EV-R1-008` (`before_jmeter_console.log`, `569` B, CLI error `Unknown arg: .0.0.1`, SHA-256 mismatch) formally excluded.
- **Open External Actions:** (1) Manual Google Drive upload via `UPLOAD_SYNC_GUIDE.md`; (2) `NC-04` PCG UAT rerun; (3) `NC-01` CR2 formal sign-off.
- **Hard Operational Rules:** Never touch MySQL port `3308`; never overwrite `Nhóm03.docx`, `feedback qaqc.docx`, or previous revision snapshots; keep final report strictly **≤ 99 pages** (target `90–95` pp).
