# HANDOFF — LocalTour SQA/QC & Training Repair Cycle (v1.2)

- **Handoff Version:** `v1.2` (supersedes `v1.0` & `v1.1`)
- **Generated At:** `2026-12-03 00:56 +07:00`
- **Host / OS:** Windows 11 Pro (24H2) x86_64
- **Workspace Root:** `D:\dan\qaqc\rp`
- **Active Git Branch (`rp`):** `test_1` @ `c2156e97a8cf05b5286bc73315bb9069363edd0a`

---

## 1. Non-Negotiable Operating Rules (Carry Forward)

1. **Screenshot STOP Rule:** Never capture browser screenshots automatically unless the user explicitly approves. Keep Selenium runs headless with `screenshotsCaptured = 0`.
2. **Database Isolation:** NEVER touch MySQL port `3308`. All local QA runtime tests must run on an ephemeral, isolated MariaDB instance on port `3309` (e.g., `db_localtour_gate4_retest` / `db_localtour_recovery_r2`) and clean up afterward.
3. **Baseline & Historical Integrity:**
   - Never modify `D:\dan\LocalTour_Project`, `D:\dan\qaqc\rp\LocalTour_Project`, `D:\dan\qaqc\rp\localtour_project_legacy`, `D:\dan\qaqc\rp\Nhóm01_Quản Lí Dự Án CNTT`, or historical Round 1 / Round 2 evidence folders.
   - Never fabricate staging/external integration results, SonarQube Quality Gates, or PCG UAT sign-offs.
   - Never commit SonarQube tokens, passwords, or `.env` files with live secrets.
4. **Windows Host Note (Microsoft Edge):** This host has **MSEdgeRedirect** installed via Windows IFEO (`HKLM\...\Image File Execution Options\msedge.exe\MSER1`) blocking `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`. Do **NOT** modify the registry; instead, point Selenium `edge.Options().setEdgeChromiumBinaryPath(...)` to `C:\Program Files (x86)\Microsoft\EdgeCore\158.0.4370.45\msedge.exe` with `C:\Users\Minht\.cache\selenium\msedgedriver\win64\158.0.4370.45\msedgedriver.exe`.

---

## 2. Repository & Revision Inventory

| Repository / Directory | Purpose | Branch / Tag | Exact HEAD SHA | Working Tree |
|---|---|---|---|---|
| `D:\dan\qaqc\rp` | Master QA/QC workspace | `test_1` | `c2156e97a8cf05b5286bc73315bb9069363edd0a` | Contains working evidence & reports |
| `D:\dan\qaqc\rp\LocalTour_Project` | Clean baseline snapshot (read-only) | `test_1` | `c2156e97a8cf05b5286bc73315bb9069363edd0a` | Clean (400/400 hashes verified) |
| `D:\dan\qaqc\rp\localtour_project_legacy` | Blind-testing defective training build (40 seeds `SEED-001`–`SEED-040`, no remotes) | `legacy-v1.0` | `b6e648c2364455c2515c4c5ee6498f82f8b35ea2` | Clean |
| `D:\dan\qaqc\rp\localtour_project_recovery` | Dev Repair Run 01 recovered build | `recovery-run-01` | `5fb5ba63d472f606f1a9e6ffda61eb821dcf2b6c` | Clean |
| `D:\dan\qaqc\rp\localtour_qa_instructor` | Restricted instructor-only package (40 unified-diff patches, manifest, rubric, traceability) | N/A | N/A | Read-only reference |

---

## 3. Verified Local Tooling

- **PHP:** `C:\Users\Minht\.config\herd-lite\bin\php.exe` (PHP `8.4.0`, `gd` + `fileinfo` loaded)
- **MariaDB / MySQL Client:** `C:\xampp\mysql\bin\mysqld.exe`, `C:\xampp\mysql\bin\mysql.exe` (MariaDB `10.4.32`)
- **Selenium:** `selenium-webdriver@4.51.0` (Node `C:/Users/Minht/node_modules`) + Chrome / Firefox / EdgeCore `158.0.4370.45`
- **Postman CLI:** `postman-cli@1.96.0` (via npm)
- **Apache JMeter:** `D:\apache-jmeter-5.6.3`
- **SonarQube:** `D:\sonarqube-26.11.0.134175` (JDK `21.0.12.101`, currently **STOPPED** to conserve RAM; start via `StartSonar.bat`, scan via `npx -y @sonar/scan`)

---

## 4. Completed Work Summary (Through v1.2)

### 4.1. Controlled Defect Seeding (Completed in v1.1)
- Seeded **40 distinct root causes** (`SEED-001`–`SEED-040`) into `localtour_project_legacy` (`b6e648c`) with 0 syntax errors and 0 confidentiality leaks.
- Delivered full restricted instructor package in `D:\dan\qaqc\rp\localtour_qa_instructor`.

### 4.2. Two-Round QA/QC Repair Cycle (Analyzed in v1.2)
- **Location:** `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\07_Training_Repair_Cycle\`
- **Round 1 (`localtour_project_legacy` @ `b6e648c`):** Independent QA identified **12 defects** (`TRN-DEF-001`–`TRN-DEF-012`) mapping 100% to all 40 seeded root causes.
- **Dev Repair Run 01 → Round 2 (`localtour_project_recovery` @ `5fb5ba6`):**
  - **12/12 defects verified**, **0 regressions**.
  - **JMeter performance:** average latency dropped `275.0 ms` → `20.0 ms` (`0%` error rate).
  - **Early Stop** recommended after `1/3` Dev Repair Runs.

### 4.3. Gate 4 Local Blockers Resolution (Completed in v1.2)
All **3 local Gate 4 blockers** from Round 2 have been root-caused, resolved, and verified with raw evidence saved under `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\05_Evidence\training\round_02_gate4_fix\`:

| Gate 4 Item | Previous Status | Root Cause | Resolution & Verified Result |
|---|---|---|---|
| **1. SonarQube SAST & Quality Gate (`TRN-DEF-012`)** | `BLOCKED` | Server stopped on port `9000`; `sonar-scanner` not in `PATH` | Booted `SonarQube 26.11.0.134175`, generated ephemeral API token (revoked after scan), ran `npx -y @sonar/scan` on both builds:<br>• `localtour-legacy-train`: `QG=OK`, `9` issues (`6` Bugs incl. `php:S1764` MAJOR at `AdminBookingController.php:80`, `2` Code Smells, `1` Vulnerability)<br>• `localtour-recovery-r2`: `QG=OK`, `8` issues (`5` Bugs, `2` Code Smells, `1` Vulnerability; **`0` PHP Bugs / `0` PHP Code Smells** — `php:S1764` **RESOLVED**) |
| **2. `TC-38` Avatar Upload (`422 !== 303`)** | `FAIL` (`50/51 PASS`) | Corrupted base64 PNG fixture at `round2_http_db_qa.mjs:1065` (`@imagecreatefrompng()` returned `false` in PHP GD — **not** an app/PHP bug) | Retested with GD-valid 64×64 PNG (`175` bytes, `GD_OK`) on isolated MariaDB `3309` / PHP `8088` → **6/6 checks PASS** (`reject_fake_jpg=422`, `reject_oversized_png=422`, `upload_valid_png=303 /tai-khoan?msg=avatar`, `delete_avatar=303 /tai-khoan?msg=avatar_removed`, `password_change_and_relogin` `401`/`303`). Effective Round 2 HTTP/DB suite: **51/51 PASS (`100%`)**. |
| **3. Microsoft Edge WebDriver (`SessionNotCreatedError`)** | `BLOCKED` | Host **MSEdgeRedirect** IFEO blocks `Edge\Application\msedge.exe` | Pointed Selenium to `EdgeCore\158.0.4370.45\msedge.exe` + `msedgedriver.exe 158.0.4370.45` (zero registry changes). Ran headless UI smoke (`0` screenshots) across 6 routes (`/`, `/tours` with `87` links, `/tours/c0000000-...-0001`, `/login -> /tai-khoan`, `/compare`, `/admin/login`) → **6/6 PASS**. |

---

## 5. Key Evidence & Report Paths

- **Gate 4 Supplementary Report:** `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\07_Training_Repair_Cycle\ROUND_02\QA_Feedback\GATE4_SUPPLEMENTARY_RESOLUTION.md`
- **Gate 4 Runtime Retest JSON (`TC-38` + Edge `158.0.4370.45`):** `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\05_Evidence\training\round_02_gate4_fix\gate4_tc38_and_edge_results.json`
- **Gate 4 SonarQube SAST Raw Evidence:** `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\05_Evidence\training\round_02_gate4_fix\sonarqube\`
  - `localtour-legacy-train_{quality_gate,measures,issues}.json` & `_scan.log`
  - `localtour-recovery-r2_{quality_gate,measures,issues}.json` & `_scan.log`
- **Round 1 & Round 2 Training Cycle Reports:** `D:\dan\qaqc\rp\LocalTour_SQA_QC_Working\07_Training_Repair_Cycle\`

---

## 6. Remaining Scope & Recommended Next Steps

1. **Out of Local Scope (Do Not Fabricate):**
   - External staging/sandbox integrations: VNPay sandbox, live VietQR reconciliation, external SMTP email delivery, Google/Facebook OAuth.
   - Official PCG / Customer UAT sign-off (`UAT-01`–`UAT-64`).
2. **Next Actions (Await User Instruction):**
   - Consolidate the final SQA/QC master report & deliverable pack (referencing Round 1, Round 2, and Gate 4 supplementary evidence) if requested by the user.
   - If the user wants visual screenshots for final report appendices, obtain explicit user approval first (per Screenshot STOP rule) before capturing any browser screenshots.
   - Commit new evidence/handoff artifacts to `test_1` only when explicitly instructed by the user.
