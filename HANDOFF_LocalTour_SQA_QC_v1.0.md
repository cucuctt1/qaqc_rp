# HANDOFF — LocalTour SQA/QC Completion & Tooling Package

## Bàn giao hiện tại (v1.1, 02/12/2026)

**Trạng thái: đã có kết quả kiểm thử nội bộ, còn việc trước nghiệm thu.** Phần v1.0 bên dưới mô tả máy và mốc của lần bàn giao trước. Dùng phần v1.1 này để tiếp tục công việc trong `qaqc_rp`.

### Nhánh và môi trường hiện tại

- Làm việc trên `qaqc_rp:test_1`. Checkpoint gần nhất `6f70af4` (`Record customer and operating settings QA`). Đợt gộp và cập nhật handoff đang ở working tree, chưa commit/push. `main` vẫn ở `26f0d69`.
- `LocalTour_Project/` là snapshot 399 file từ `c3859d5`, được `qaqc_rp` theo dõi trực tiếp từ `f323b62`. Source QA có thể sửa trên `test_1`. Git trong thư mục này sử dụng repo cha `qaqc_rp`.
- Windows 11, PHP 8.2.12 tại `C:\xampp\php\php.exe`, MariaDB 10.4.32. Web QA `127.0.0.1:8088`, DB QA `127.0.0.1:3308/db_localtour_qa`, datadir riêng ngoài repo. Khi đổi máy, tạo instance QA riêng và cấu hình `LocalTour_Project/src/.env` từ mẫu. `.env` đang được Git ignore.
- Từ `LocalTour_Project/src`, dùng `scripts/install_database.php` và `scripts/check_install.php`. Chạy web bằng `C:\xampp\php\php.exe -S 127.0.0.1:8088 -t public public/router.php`. `TC-08` cần thêm tiến trình PHP bind `127.0.0.1:8089` cùng DB QA để gửi hai yêu cầu song song. Cổng `8089` hiện đã dừng.
- Các runner có luồng quản trị đọc `LOCALTOUR_QA_ADMIN_PASSWORD`. Tạo lại mật khẩu admin mẫu bằng `scripts/create_admin.php --email=admin@localtour.test --generate` trỏ đúng DB QA. Đưa mật khẩu vào biến môi trường phiên kiểm thử rồi xóa sau khi chạy. Runner tạo dữ liệu mẫu và thay đổi nghiệp vụ trên DB QA.

### Bằng chứng đợt kiểm thử gộp

Source ứng dụng của ba lượt dưới đây dùng checkpoint `6f70af4`. Các script kiểm thử đợt này đang nằm trong working tree. Số bài và bước con trong TAP khác với số ca `TC-*` theo catalog.

| Lượt | Kết quả | Bằng chứng |
| --- | --- | --- |
| Kiểm thử HTTP và đối chiếu DB | 23/23. Danh mục/chi tiết tour, thống kê admin, quản lý nội dung và nguồn, tương tác tour, bình luận, kiểm duyệt đánh giá, hồ sơ khách hàng. | [http-combined-final.tap](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/http-combined-final.tap) |
| Đặt tour và xử lý đơn | 5/5. Vé người lớn/trẻ em, phụ thu nhóm và tùy chọn theo khách, đặt gói, giữ chỗ 30 phút, từ chối xác nhận đơn chưa trả, đối chiếu khoản mẫu, đổi ngày và hủy. | [booking-supported.tap](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/booking-supported.tap) |
| Trình duyệt headless | 16/16. Chrome desktop, Chrome giả lập 360 px và Edge desktop. Trung vị thời gian hiện nội dung chính 494 ms cho danh sách, 581 ms cho trang chi tiết, mỗi trang đo 3 lần. | [browser-accepted.tap](LocalTour_SQA_QC_Working/05_Evidence/supplementary/2026-12-02-consolidated/browser-accepted.tap) |

Các lượt trước đạt được giữ làm đối chiếu. Các lỗi đã sửa trong quá trình chạy lại gồm selector so sánh, chờ phần tử sau khi tải lại và ảnh test nhỏ hơn kích thước hợp lệ. Bộ chia sẻ TC-33 dùng stub Web Share/clipboard để kiểm tra URL trong trình duyệt. Đối chiếu thanh toán dùng bản ghi VietQR mẫu và thao tác quản trị nội bộ.

### Đối chiếu hiện tại 49 System Test Case

Đây là kết quả đối chiếu từ bằng chứng nội bộ qua các checkpoint `f323b62` đến `6f70af4`. Các checkpoint này dùng cùng source ứng dụng baseline. Checklist chính thức `UAT-01`–`UAT-64` thuộc PCG.

| Trạng thái | Số ca | Mã ca |
| --- | ---: | --- |
| Pass | 29 | TC-01–08, TC-13–18, TC-21, TC-23–27, TC-29, TC-31–32, TC-34–37, TC-42, TC-46 |
| Partial | 18 | TC-09–12, TC-19–20, TC-22, TC-30, TC-33, TC-38–39, TC-41, TC-43–45, TC-47–49 |
| Blocked | 1 | TC-40 |
| Not Run | 1 | TC-28 |

### Việc còn lại, theo thứ tự bàn giao

1. **Lưu checkpoint và đồng bộ hồ sơ.** Kiểm tra `git status`, `git diff --check` rồi commit đợt gộp trên `test_1`. Tab `QA_test_1_2026-12-02` của [Test Execution Register](LocalTour_SQA_QC_Working/03_QC_Test_Management/Test_Execution_Register.xlsx) mới cập nhật đến dòng `QA-28`. Thêm lượt gộp và đối chiếu mã ca bằng các log ở trên. Cập nhật báo cáo hiệu năng, môi trường, checklist và phần giới hạn. Khi cập nhật audit, thống nhất quy tắc tính `CHK-15` và đối chiếu chênh lệch cũ 23/32 so với số dòng trạng thái trong workbook.
2. **Chạy các phần nghiệp vụ còn thiếu.**

   | Mã ca | Phần cần chạy hoặc đối chiếu |
   | --- | --- |
   | TC-09–12 | Đã kiểm tra giữ chỗ, cửa sổ VietQR, từ chối xác nhận khi chưa trả, đối chiếu khoản mẫu và chống xác nhận lặp. Cần VNPay sandbox và tài khoản VietQR thử để chạy giao dịch, các kết quả sai số tiền/trạng thái và đối chiếu theo checklist. |
   | TC-19–20 | Đã so sáu trạng thái và tổng theo bộ lọc ngày/tháng/năm, tổng thu trừ hoàn. Đối chiếu từng kỳ hiển thị và từng khoản hoàn đã hoàn tất với dữ liệu nguồn. |
   | TC-22 | Đã tìm đúng mã đơn và mở chi tiết. Chạy thêm lọc theo trạng thái, tìm theo khách và rà trường hiển thị theo vai trò. |
   | TC-28 | Tạo dữ liệu riêng cho lịch đã kết thúc, gồm thu/hoàn và phí đã chụp lúc đặt. Đối chiếu công thức, xác minh tài khoản nhận tiền thử, kiểm tra trùng khoản và ghi nhận chi trả bằng mã mẫu. |
   | TC-30 | Đã chạy API lọc và UI lưu/xóa giá. Bổ sung điểm đón, nút quay lại và tổ hợp đủ điều kiện. |
   | TC-33 | Đã kiểm tra URL qua stub ở trang chi tiết. Kiểm tra clipboard/bảng chia sẻ thật và nút trên thẻ tour. |
   | TC-38–39 | Hồ sơ đã chạy nhập sai, chiều riêng tư giữa hai khách, đổi mật khẩu và tải/xóa ảnh. Bổ sung vai trò admin/đơn vị và các biên hồ sơ còn thiếu. Với Menu, kiểm tra điều hướng xuyên các trang đã đăng nhập và đối chiếu nội dung Trợ giúp với thông số vận hành. |
   | TC-40–41, TC-49 | TC-40 cần người dùng mục tiêu để quan sát hoàn thành luồng. Đã chạy smoke người dùng chưa đăng nhập trên Chrome/Edge và viewport Chrome 360 px. Bổ sung đặt tour và các khu khách/admin/đơn vị trên từng trình duyệt, viewport. |
   | TC-43–45, TC-47–48 | Mở rộng ma trận phân quyền/riêng tư ngoài các fixture đã chạy. Đã có bằng chứng idempotency, sức chứa, trả chỗ và audit. Cần kiểm tra rollback/phục hồi ở instance riêng và cập nhật các loại nội dung tour ngoài mô tả. |

3. **Hoàn thiện bằng chứng công cụ và cài đặt.** Đã có PHP, Newman, Selenium và JMeter cục bộ. SonarQube chưa chạy trên máy hiện tại. Cần server/scanner và quyền tạo token QA. `S6-05` có một biên bản bổ sung, cần thử cài đặt trên các máy độc lập còn lại. Quy trình Task Scheduler chưa chạy. Giữ các lượt mới ở chế độ headless, không chụp ảnh nếu chưa được xác nhận riêng.
4. **Chốt nghiệm thu bằng PCG.** Xác định commit ứng viên, chạy smoke và hồi quy trên đúng bản bàn giao. PCG chạy lại UAT sau sửa, đối chiếu đủ 64 ca, đạt 61/61 Must, xác nhận các mục 8–9 và quyết định nghiệm thu. Hiện chưa có xác nhận này.

Runner chính: [HTTP và DB QA](LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/local_booking_host_qa.mjs) với `node --test --test-name-pattern='^Batch' <file>`. [Selenium QA](LocalTour_SQA_QC_Working/03_QC_Test_Management/Tools/consolidated_browser_qa.mjs) dùng `selenium-webdriver`, Chrome và Edge trên cổng QA, chạy bằng `node --test <file>`. Giữ phiên bản browser/driver và đường dẫn log kèm từng lượt.

---

## Hồ sơ bàn giao lịch sử (v1.0)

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
