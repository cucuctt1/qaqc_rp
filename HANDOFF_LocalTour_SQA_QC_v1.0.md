# HANDOFF — LocalTour SQA/QC Completion & Tooling Package (v1.0)

| Field | Value |
|---|---|
| **Document Version** | `v1.0` |
| **Created At** | `2026-12-02 17:48+07:00` |
| **Working Directory** | `d:\dan\qaqc\rp` |
| **Standalone Repo & Branch** | `d:\dan\qaqc\rp\LocalTour_Project` — branch `qa/sqa-qc-completion` @ `2c8ac65` (`main` untouched @ `c3859d5`, no remotes) |
| **Working Deliverables Folder** | `d:\dan\qaqc\rp\LocalTour_SQA_QC_Working` (`47` files) |
| **Current State** | **PAUSED (Ready for Next Instruction)** — All docs, PHP offline tests, and 4 QA tool configs prepared & syntax-validated; stopped before any GUI/browser/screenshot-dependent execution. |

---

## 1. Non-Negotiable Rules & Constraints

1. **Screenshot STOP Rule (CRITICAL):** Whenever a test tool requires screenshots or GUI/browser capture to work or collect evidence, **STOP and wait** until the user explicitly asks to continue.
2. **Read-Only Source Baselines (NEVER MODIFY):**
   - Original repository: `D:\dan\LocalTour_Project` (untouched).
   - Local Google Drive snapshot: `D:\dan\qaqc\rp\Nhóm01_Quản Lí Dự Án CNTT` (`64` files, untouched).
   - `main` branch in `d:\dan\qaqc\rp\LocalTour_Project` (`c3859d5`, untouched; all QA commits go to `qa/sqa-qc-completion`).
3. **Evidence Integrity:** Never fabricate historical results, dates, metrics, or screenshots. Always distinguish historical evidence vs. `2026-12-02` supplementary runs vs. prepared/unexecuted scripts.
4. **Database Safety:** MySQL is running on port `3308` and requires credentials (`root` without password is denied). Do **not** guess passwords or mutate any non-disposable database.

---

## 2. Reference Specifications in Root (`d:\dan\qaqc\rp\`)

- `LocalTour_SQA_QC_Claude_Master_Execution_Plan.md` — 5-phase SQA/QC Master Execution Plan (`OBS-01`–`OBS-10`, 22 deliverables).
- `qa-qc-agent-prompt.md` — Vietnamese QA/QC operational prompt (3+ testing rounds, 8-tool matrix, metric formulas).
- `qa-qc-test-completion.md` — 32-item ISO/IEC/IEEE 29119 & ISTQB CTFL v4.0.1 acceptance checklist.

---

## 3. Completed Work (as of v1.0)

### 3.1 Standalone Git Clone (`d:\dan\qaqc\rp\LocalTour_Project`)
- Cloned cleanly from `D:\dan\LocalTour_Project`, aligned `main` to `c3859d5`, removed `origin` remote (100% decoupled).
- Branch `qa/sqa-qc-completion` commits:
  - `cd46c1f` — Updated stale root `README.md` (`OBS-01`, preserving historical note) and added zero-dependency PHP 8 CLI automated test suite (`tests/automated/TestRunner.php`, `tests/automated/run.php`, `tests/automated/README.md`).
  - `2c8ac65` — Added `sonar-project.properties` for local SonarQube analysis.
- **PHP Automated Suite Execution (`2026-12-02`):**
  - Command: `php tests/automated/run.php --out-dir=tests/results/2026-12-02-supplementary-automated`
  - Result: **19 Passed, 0 Failed, 1 Skipped** (`DatabaseIntegration` safely skipped because `LOCALTOUR_TEST_DB` is unset), **70 assertions**, `211.62 ms`, exit code `0`.
  - Raw logs (`console.log`, `results.json`, `junit.xml`) saved in both `LocalTour_Project/tests/results/2026-12-02-supplementary-automated/` and `LocalTour_SQA_QC_Working/05_Evidence/automated-test-results/`.

### 3.2 Complete SQA/QC Documentation Package (`d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\`, 47 files)
- `00_Project_Control/` — Baseline inventory (`64` Drive + `399` Repo files), Gap Analysis, Cross-Document Consistency Register (`CON-01`–`CON-11`), Change Log, Decision & Assumption Log.
- `01_SQA_Planning/` — `SQA_Plan.md`, Quality Objectives, Roles & Responsibilities, Review & Audit Plan, Checklists, `SUPPLEMENT_Code_and_DB_Review_2026-12-02.md`, Nonconformance Register (`NC-01`–`NC-04`).
- `02_Requirements_and_Design_Quality/` — Requirements Baseline, `RTM_Master.xlsx` (`36 FR + 10 NFR + 39 US` with Excel `COUNTIF` formulas), Requirements & Design Review Records, Architecture & Data Consistency Audit.
- `03_QC_Test_Management/` — `Master_Test_Plan.md`, `Test_Case_Catalog.xlsx` (`TC-01`–`TC-49` + `TC-050`–`TC-069`), `Test_Execution_Register.xlsx`, `Defect_Register.xlsx` (`DEF-01`–`DEF-21`), Retest & Regression Matrix, `UAT_Reconciliation.xlsx` (`UAT-01`–`UAT-64`), Test Data Catalog, Environment Register, Security / Performance / Installation Reports, and `Tools/` artifacts.
- `04_Metrics_and_Quality_Evaluation/` — Metrics Dictionary, formula-driven Dashboard, Quality Evaluation Report, Root Cause Analysis, CAPA Register.
- `05_Evidence/` — Automated PHP test raw outputs.
- `06_Final_Audit/` — `Final_Documentation_Audit.md`, `Report_Readiness_Checklist.xlsx` (all 32 items of `qa-qc-test-completion.md`), `Open_Gaps_and_Limitations.xlsx`.

### 3.3 Key Verified Project Facts (Single Source of Truth)
- **Codebase (`@ c3859d5`):** `399` files; `182` PHP files (`0` `php -l` syntax errors on PHP 8.4.0); `44` controllers, `36` models, `12` services, `67` views, `152` routes (`73 GET`, `79 POST`); `42` SQL scripts (`01`–`42`) + `db_localtour.sql` defining **40 tables** and **184 stored procedures**; `0` direct SQL queries in `src/app/`; `78/78` web POST routes check CSRF (1 HMAC webhook `/payments/momo/ipn`); `0` hardcoded secrets.
- **Authoritative Drive Excel:** `Nhóm01_Quản Lí Dự Án CNTT\Excel_quản lí\Test Documentation LocalTour.xlsx` (`2026-12-01`) is newer than the `2026-11-28` copy.
- **Historical Defects (`DEF-01`–`DEF-21`):** `0` Critical, `1` High (`DEF-16` fixed in `b2547cd`), `4` Medium (`DEF-01, 04, 17, 21`), `16` Low — `21/21` closed internally.
- **PCG UAT (`19/11/2026`, `UAT-01`–`UAT-64`):** `28` Đạt (`43.75%`; PCG header typo wrote `27` but listed 28 IDs), `32` Một phần (`50.00%`), `2` Không đạt (`UAT-63`/`DEF-18`, `UAT-64`/`DEF-19`), `2` Bị chặn (`UAT-21`, `UAT-22` VNPay sandbox). PCG has **not** rerun UAT after 20–21/11 fixes.
- **Known Nonconformances:** `NC-01` (missing formal CR2 approval evidence), `NC-03` (`S6-05` installation log 100% blank across Machine 1/2/3).

---

## 4. Verified Local Environment & Prepared Tooling

| Tool / Service | Verified Location / Version | Current Status | Prepared Artifact |
|---|---|---|---|
| **PHP CLI** | PHP `8.4.0` (Herd Lite) + `8.0.30` (XAMPP) | Executed (`19 PASS, 1 SKIP`) | `LocalTour_Project/tests/automated/run.php` |
| **Postman CLI** | `postman-cli@1.96.0` (`C:\Users\Minht\AppData\Roaming\npm\postman.ps1`) | Ready (CLI, JSON validated) | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/LocalTour_API_Postman_Collection.json` |
| **Apache JMeter** | `5.6.3` (`D:\apache-jmeter-5.6.3\bin\jmeter.bat`), Java `21.0.12.1` | Ready (non-GUI CLI, XML validated) | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/LocalTour_LoadTest.jmx` |
| **Selenium (npm)** | `selenium-webdriver@4.51.0` (`C:\Users\Minht\node_modules\selenium-webdriver`) | Ready (`node --check` passed) — **PAUSED** | `LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/selenium_smoke.mjs` |
| **SonarQube** | `D:\sonarqube-26.11.0.134175\bin\windows-x86-64\StartSonar.bat` | Server stopped (`:9000` closed); `sonar-scanner` not in `PATH` | `LocalTour_Project/sonar-project.properties` |
| **MySQL** | `mysqld` listening on `127.0.0.1:3308` | Running; requires DB user/password | Env vars for `DatabaseIntegration` test |
| **Web Ports** | `80`/`443` = XAMPP Apache (404 for LocalTour); `8080` = Tomcat `8.5.96` | LocalTour not currently served | Recommended local port: `127.0.0.1:8088` |

Full copy-paste commands are documented in:
`d:\dan\qaqc\rp\LocalTour_SQA_QC_Working\03_QC_Test_Management\Tools\README_Tool_Execution.md`

---

## 5. Open Gaps & Next Steps (Awaiting User Direction)

1. **Serve LocalTour locally (if running live API/Load/UI tests):**
   - Provide disposable test DB credentials on MySQL port `3308` (or confirm target `.env` / URL).
   - Start local PHP server on port `8088` (`php -S 127.0.0.1:8088 -t src/public`) to avoid colliding with Tomcat on `8080`.
2. **Execute CLI-only suites (once app is reachable):**
   - Run **Postman CLI** against `LocalTour_API_Postman_Collection.json` and save raw output to `05_Evidence/supplementary/`.
   - Run **JMeter CLI** (`jmeter.bat -n -t LocalTour_LoadTest.jmx ...`) and save `.jtl` + HTML report to `05_Evidence/supplementary/`.
   - Optionally run PHP `DatabaseIntegration` test with disposable DB env vars.
3. **Execute SonarQube (requires user decision / browser token):**
   - Start `D:\sonarqube-26.11.0.134175\bin\windows-x86-64\StartSonar.bat`, generate project token at `http://localhost:9000`, and install/run `sonar-scanner` (or `npx sonarqube-scanner`).
4. **Execute Selenium UI tests & screenshots (ONLY after user lifts STOP rule):**
   - Run `selenium_smoke.mjs` (set `CAPTURE_SCREENSHOTS=true` only when user approves).
5. **Re-sync SQA/QC workbooks:**
   - Update `Test_Execution_Register.xlsx`, `Performance_Test_Report.md`, `Environment_and_Configuration_Register.xlsx`, and `Report_Readiness_Checklist.xlsx` with any new verified run results.

---

## 6. Version History

| Version | Date & Time | Author / Agent | Summary of Changes |
|---|---|---|---|
| **v1.0** | `2026-12-02 17:48+07:00` | Antigravity | Initial comprehensive handoff capturing baseline isolation, 47 SQA/QC deliverables, PHP automated test pass (`19/20`), verified 4-tool environment, validated configs, and STOP-point status. |
