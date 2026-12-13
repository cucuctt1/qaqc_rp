# LOCALTOUR SQA/QC DOCUMENTATION COMPLETION
## Master Execution Plan and Claude Agent Instructions

**Document type:** Execution specification / agent handoff  
**Language:** English (primary instructions)  
**Project:** LocalTour – Local tour discovery, comparison and booking platform  
**Course:** Software Quality Assurance and Quality Control (SQA/QC)  
**Drive baseline:** https://drive.google.com/drive/folders/1isVrprqH9bm_Gq929d-5iYLcunXm8hK1  
**Application repository:** https://github.com/kannar04/LocalTour_Project  
**Audit basis:** The Drive folder and GitHub `main` branch inspected when this plan was prepared. Reconfirm the current revision before changing anything.

---

# PART I — MISSION AND NON-NEGOTIABLE RULES

## 1. Mission

Act as the lead SQA/QC documentation and test-engineering agent for LocalTour. Your task is to turn the existing project records into a **complete, internally consistent, evidence-backed SQA/QC documentation package** that can support the subsequent writing of the university course report.

This is not merely a report-writing task. Build the underlying quality-management, traceability, testing and evaluation evidence package.

You must:

1. Read and understand the existing project documentation in the supplied Drive folder.
2. Inspect the actual application source code and database scripts in GitHub.
3. Reconcile documents with implementation, test records, UAT records, defects, project history and available evidence.
4. Identify missing, weak, contradictory, outdated, duplicated and unsupported information.
5. Create or improve necessary SQA/QC documents and traceability artifacts.
6. Add executable automated tests to the source repository where technically appropriate.
7. Execute tests only when the environment and dependencies are genuinely available.
8. Record actual results, environment, software version/commit, execution date, tester and evidence.
9. Preserve all existing final/baseline records and distinguish baseline records from new supplements.
10. Produce a final documentation inventory and readiness assessment.

The objective is a **defensible evidence package**, not an artificially perfect project history.

## 2. Project context and current audit baseline

LocalTour is a PHP/MySQL web application for discovering, comparing and booking local tours. `src/README.md` describes a custom PHP 8.2 MVC application, MariaDB/MySQL accessed through PDO and stored procedures, Bootstrap 4.6.2, jQuery, PHP sessions, CSRF protection, VNPay sandbox and VietQR integrations.

The repository contains substantial implementation artifacts, including:

- `src/app/controllers/`
- `src/app/models/`
- `src/app/services/`
- `src/app/views/`
- `src/core/`
- `src/config/`
- `src/database/`
- `docs/`
- `planning/`
- `tests/`

The Drive folder contains project subfolders such as `Báo cáo cuối kì`, `LocalTour - Tài liệu dự án và minh chứng kiểm thử`, `Checlist UAT`, `Tuần 1`–`Tuần 7`, `Excel_quản lí` and `ProjectLibre`.

The testing/documentation folder includes (among other files):

- `Test Documentation LocalTour.xlsx`
- `T-1 Tài liệu và kết quả kiểm thử.docx`
- `T-2 Kế hoạch kiểm thử hệ thống.docx`
- `T-3 Test Case hệ thống TC-01 - TC-49.xlsx`
- `T-4 Quản lý kết quả kiểm thử.docx`
- `T-5 Báo cáo chạy thử nội bộ 15-11-2026.docx`
- `S6-04 Kế hoạch, checklist và kết quả UAT.xlsx`
- `S6-05 Kết quả thử cài đặt trên máy khác.docx`
- `S6-02 Hướng dẫn cài đặt.docx`
- `S6-03 Hướng dẫn sử dụng.docx`
- Project Charter, Team Charter, Stakeholder Register
- SRS-related and Sprint 3–6 requirements/design documents
- Source-code and database documentation snapshots

The repository currently includes:

- `tests/README.md`
- `tests/test_plan.md`
- `tests/test_cases.md`
- `tests/results/README.md`
- `tests/results/2026-11-15_internal-test-report.md`
- `docs/sprint6/04-uat-checklist.md`
- `docs/sprint6/05-bien-ban-thu-cai-dat.md`

The test plan identifies a baseline of SRS v1.2, User Stories US-01–US-39, FR-01–FR-36, NFR-01–NFR-10 and UAT-01–UAT-64. The system test catalog defines TC-01–TC-49. The repository baseline marks these test cases `Not Run` and states that per-case execution evidence is not present there. The repository also states that no automated test suite is currently present. Verify the current branch before relying on these observations.

## 3. Known audit observations — revalidate each one

These are leads from the audit, not immutable facts. Reopen the exact current source before changing anything.

| ID | Observation | Required action |
|---|---|---|
| OBS-01 | Root `README.md` describes an initial scaffold with no application code, while the current repository has substantial PHP application code and `src/README.md` describes a mature implementation. | Verify both files and current source. Correct the stale root README without erasing valid project history. |
| OBS-02 | `src/README.md` describes functionality through Sprint 6/CR2. | Verify the described features against controllers, models, views, routes and stored procedures. |
| OBS-03 | TC-01–TC-49 are designed test cases and marked `Not Run` in the repository baseline. | Never silently mark them Pass. Create a separate run record for newly executed tests. |
| OBS-04 | Repository records 54 internal cases on 13 Nov 2026 and 64 on 15 Nov 2026, but does not contain complete per-case Pass/Fail evidence supporting 64/64 Pass. | Reconcile T-5, Test Documentation workbook and repository execution report. |
| OBS-05 | A prior UAT snapshot was recorded as 64 cases: 28 Pass, 32 Partial, 2 Fail and 2 Blocked. | Reopen the UAT workbook and verify exact labels, counts, date, scope and denominator. |
| OBS-06 | A later internal recheck was reported as 8 passing cases, but was not a full independent PCG rerun. | Find exact evidence. Keep internal retest separate from PCG's UAT. |
| OBS-07 | TC-01–TC-49 are not proof that 49 tests were executed. | Keep test design and execution status separate. |
| OBS-08 | S6-05 was previously observed as a largely blank multi-machine installation record. | Reopen it. Do not fabricate machine records. Perform a new installation test if an independent environment exists. |
| OBS-09 | Existing records include system, integration, internal execution and UAT activities that can be confused. | Define a consistent testing taxonomy and classify every record correctly. |
| OBS-10 | Quality planning, formal review/audit records, metrics and consolidated traceability were identified as weak or incomplete. | Inspect the full Drive tree and repository before creating supplements. Reuse valid records; avoid duplication. |

The above counts and findings are not permission to fabricate or backfill missing records. If current source material differs, document the discrepancy and identify the authoritative source with a version/date rationale.

## 4. Non-negotiable integrity rules

### 4.1 Preserve the baseline

Existing documents are considered near-final and approved project records unless the owner explicitly authorizes otherwise.

- Never overwrite, delete, rename, move or silently replace baseline documents.
- Never edit the only copy of an existing workbook, report, plan, SRS or UAT record.
- Create a clearly labelled working copy, revised version or supplemental document.
- Keep a change log linking every revised artifact to its baseline.
- If Drive write access is unavailable, create local deliverables and state the limitation.
- Do not commit directly to the application's default branch. Use a dedicated branch and pull request.

Suggested naming for new copies/artifacts:

- `WORKING_<original-name>_v1.0`
- `SUPPLEMENT_<topic>_v1.0`
- `EXECUTION_<test-level>_<YYYY-MM-DD>_<commit>`
- `AUDIT_<artifact>_<YYYY-MM-DD>`

Do not rename original files merely to follow this convention.

### 4.2 Never fabricate historical evidence

Never invent a review meeting, approval, participant, date, sign-off, test execution, screenshot, log, database record, customer confirmation, performance measurement, test coverage percentage, defect closure date or severity.

Never:
- Backdate a test execution.
- Mark an old `Not Run` test as Pass because the feature appears to work now.
- Present a developer's internal retest as PCG's independent UAT.
- Claim a test was run on a different machine if it was not.
- Claim static analysis, security testing, load testing, code review or configuration audit occurred without evidence.
- Convert assumptions into facts.

If an activity is performed now, label it **supplementary/current verification**, record the real date and current commit/build, and do not make it look like a historical Sprint activity.

### 4.3 Evidence categories

Use these labels consistently:

1. **Historical project evidence** – created during the original project period.
2. **Existing baseline artifact** – approved plan, specification, checklist or design document.
3. **Supplementary verification** – newly performed after the original project period.
4. **Derived analysis** – calculated from verified data; include formula and input references.
5. **Proposed process/document** – recommended QA procedure or template not proven to have been used.
6. **Unverified claim** – mentioned in a document but unsupported by inspectable evidence.
7. **Not applicable / Out of scope** – irrelevant to project/course scope, with rationale.

### 4.4 Terminology must be precise

- **QA:** planned, systematic, process-oriented activities intended to provide confidence that quality requirements will be met.
- **QC:** product-oriented activities that inspect/evaluate deliverables and detect defects.
- **Verification:** evidence that specified requirements/design constraints have been met.
- **Validation:** evidence that the product supports intended user needs and use.
- **Acceptance/UAT:** stakeholder/customer decision based on agreed acceptance criteria. A developer's internal test is not customer acceptance.

Do not classify every test as QA. Do not treat a document as proof that an activity occurred.

---

# PART II — CLAUDE AGENT OPERATING MODEL

## 5. Work in controlled phases

Do not begin by rewriting every document. Follow this sequence.

### Phase 0 — Access, safety and baseline capture

1. Confirm access to the Drive folder and GitHub repository.
2. Record current date/time, GitHub default branch and exact commit SHA.
3. Recursively inventory the Drive folder and relevant subfolders.
4. Inventory the complete GitHub repository tree.
5. Identify source documents, duplicate versions, archived items, spreadsheets, reports, evidence and code artifacts.
6. Save a read-only baseline inventory before making changes.
7. Determine whether Drive files can be copied/edited through available connectors. If not, work locally.
8. Confirm local development environment and tools before promising executable test results.

**Phase 0 output:** `00_Baseline_Inventory_and_Access_Report.xlsx` or equivalent structured Markdown/CSV.

Minimum inventory fields:

`Artifact ID | Exact file name | Drive/repository path | Type | Version/date | Modified date | Status | Purpose | SQA/QC section | Evidence category | Baseline/working/supplemental | Inspection status | Issue | Proposed action | Owner | Dependency | Approval required`

### Phase 1 — Evidence-led audit and reconciliation

Read actual contents. For spreadsheets, inspect relevant sheets, headers, formulas, populated ranges, hidden sheets if accessible, and notes/comments. For Word documents, inspect sections, tables, captions and appendices. For code, inspect implementation rather than relying only on README descriptions.

Create:

- `01_Document_Evidence_Gap_Analysis.xlsx`
- `02_Cross_Document_Consistency_Register.xlsx`
- `03_Requirements_and_Test_Traceability.xlsx`
- `04_Defect_and_Retest_Reconciliation.xlsx`

Every finding must include a precise source locator: file path/link, worksheet/tab, table/section, row/record or code path/function. Avoid vague findings without explaining what is missing and how it was verified.

### Phase 2 — Quality framework and SQA documents

Create the missing QA framework and process records using actual project context. Distinguish proposed procedures from activities proven to have occurred.

### Phase 3 — QC, test design and executable tests

Improve test design, coverage, automation where feasible, execution logging, defect linkage, regression and evidence handling.

### Phase 4 — Evidence consolidation and quality evaluation

Reconcile results, calculate metrics from verified data, document limitations and prepare the quality evaluation package.

### Phase 5 — Independent final audit and report-readiness gate

Run a final cross-document and source-code consistency audit. Do not declare the package ready until critical blockers are resolved or formally documented as limitations.

## 6. Mandatory agent behavior

- Be autonomous in research and implementation where access permits.
- Do not stop after producing a gap list. Proceed to create approved supplements and tests.
- Do not ask the user to repeat information already available in project files.
- Ask only when a genuine decision or permission is required (e.g. overwrite an original, change business logic, use external services, accept a risk, or perform a destructive database operation).
- If a dependency is unavailable, continue independent tasks and record the blocker.
- Do not claim completion based only on file creation. Verify content, links, formulas, code, tests and outputs.
- Do not write the final course report unless explicitly asked. This task prepares the evidence package.
- Use Vietnamese for project-facing documentation unless an existing artifact or course requirement dictates otherwise. This master instruction is in English for agent precision.
- Maintain consistent terminology and IDs.
- Every new document should include purpose, scope, owner/role, version, date, status, references, assumptions, limitations and revision history as appropriate.

---

# PART III — TARGET DOCUMENTATION PACKAGE

## 7. Suggested working folder architecture

Create a new working area. This is a target architecture, not a requirement to create empty files for every line. Consolidate related records where useful.

```text
LocalTour_SQA_QC_Working/
├── 00_Project_Control/
│   ├── 00_Baseline_Inventory_and_Access_Report.xlsx
│   ├── 01_Document_Evidence_Gap_Analysis.xlsx
│   ├── 02_Cross_Document_Consistency_Register.xlsx
│   ├── 03_Change_Log.xlsx
│   └── 04_Decision_and_Assumption_Log.xlsx
├── 01_SQA_Planning/
│   ├── SQA_Plan.md
│   ├── Quality_Objectives_and_Acceptance_Criteria.xlsx
│   ├── SQA_Roles_and_Responsibilities.xlsx
│   ├── SQA_Review_and_Audit_Plan.md
│   ├── SQA_Checklists/
│   ├── Review_Records/
│   └── Nonconformance_Register.xlsx
├── 02_Requirements_and_Design_Quality/
│   ├── Requirements_Baseline_and_Change_History.xlsx
│   ├── RTM_Master.xlsx
│   ├── Requirements_Review_Record.md
│   ├── Design_Review_Record.md
│   └── Architecture_and_Data_Consistency_Audit.md
├── 03_QC_Test_Management/
│   ├── Master_Test_Plan.md
│   ├── Test_Case_Catalog.xlsx
│   ├── Test_Execution_Register.xlsx
│   ├── Test_Data_Catalog.xlsx
│   ├── Environment_and_Configuration_Register.xlsx
│   ├── Defect_Register.xlsx
│   ├── Retest_and_Regression_Matrix.xlsx
│   ├── UAT_Reconciliation.xlsx
│   ├── Performance_Test_Report.md
│   ├── Security_Test_Report.md
│   └── Installation_and_Compatibility_Report.md
├── 04_Metrics_and_Quality_Evaluation/
│   ├── Quality_Metrics_Dictionary.xlsx
│   ├── Quality_Metrics_Dashboard.xlsx
│   ├── Quality_Evaluation_Report.md
│   ├── Root_Cause_Analysis.xlsx
│   └── Corrective_and_Preventive_Action_Register.xlsx
├── 05_Evidence/
│   ├── historical/
│   ├── supplementary/
│   ├── automated-test-results/
│   ├── screenshots/
│   ├── logs/
│   └── database/
├── 06_Final_Audit/
│   ├── Final_Documentation_Audit.md
│   ├── Report_Readiness_Checklist.xlsx
│   └── Open_Gaps_and_Limitations.xlsx
└── README.md
```

## 8. Required document specifications

### 8.1 SQA Plan

Create a detailed `SQA_Plan.md` covering:

1. Document control and revision history.
2. Purpose and quality policy for LocalTour.
3. Product overview and verified technology/architecture.
4. Scope of QA and QC.
5. Applicable requirements and project baselines.
6. Quality characteristics and measurable objectives.
7. Lifecycle phases and quality activities.
8. Roles, responsibilities and authority.
9. Standards, conventions and templates actually used or proposed.
10. Requirements and design review process.
11. Code review and static analysis approach.
12. Testing strategy and test levels.
13. Configuration management and change control.
14. Defect/nonconformance management.
15. Metrics, reporting and escalation.
16. Risks and quality constraints.
17. Tools and environments.
18. Entry/exit criteria.
19. Evidence retention and traceability.
20. Deviations, waivers and limitations.

For every activity identify whether it was performed historically, is performed now, or is proposed; responsible role; input/output; entry/exit criteria; expected evidence; and actual evidence reference, if any.

Do not imply a formal SQA process existed throughout original development if records do not prove it. A present-day plan may be a retrospective quality framework and must be labelled accordingly.

### 8.2 Quality Objectives and Acceptance Criteria

For each objective define:

- Objective ID and quality characteristic
- Rationale
- Measurement definition and formula
- Unit and data source
- Baseline value (if known)
- Target (approved or explicitly proposed)
- Actual value and measurement date
- Owner and limitations

Consider functional suitability, reliability/data integrity, performance efficiency, security, usability, compatibility, maintainability, testability and installability only where applicable and measurable.

Do not select arbitrary thresholds and then claim the project met them. Do not claim formal ISO compliance without an actual compliance assessment.

### 8.3 SQA Review and Audit Plan

Create a plan and reusable checklists for:

- Requirements review
- Architecture/design review
- Database/schema/stored procedure review
- Code review
- Interface/API contract review
- Test plan and test-case review
- Configuration/documentation audit
- Release/deployment readiness review

Each checklist item needs: Review ID, artifact/component, criterion, method, result (`Conformant`, `Nonconformant`, `Not Verified`, `Not Applicable`), Finding ID, evidence/location, reviewer, review date, corrective action and closure status.

Do not manufacture historical review minutes. Any review conducted now must use the real reviewer/date and be labelled supplementary.

### 8.4 Requirements baseline and RTM Master

Create a consolidated RTM with:

`Requirement ID | Requirement description | Type (FR/NFR/business rule/constraint) | Source and exact locator | Baseline/version | User Story ID | Acceptance criteria | Design artifact | Code component(s) | Database table/procedure(s) | Test Case ID(s) | UAT Case ID(s) | Defect ID(s) | Verification status | Validation status | Evidence references | Gap/notes`

Traceability must be bidirectional:
- Every in-scope requirement maps to design/implementation and test coverage, or has an explicit reason why not.
- Every test case maps to requirements or a justified cross-cutting concern.
- Every defect maps to affected requirement/test/component where possible.

Do not invent IDs. Preserve US-01–US-39, FR-01–FR-36 and NFR-01–NFR-10 only if confirmed in authoritative SRS v1.2 and backlog. Record mismatches between Drive and GitHub SRS versions.

### 8.5 Master Test Plan

The existing `tests/test_plan.md` is a useful baseline. Compare every section before creating a versioned master plan or working copy. Include:

- Objectives, scope and exclusions
- Test basis and baselines
- Test levels and types
- Test approach and techniques
- Roles and independence
- Test environment and data strategy
- Tools
- Entry/exit criteria
- Suspension/resumption criteria
- Defect workflow and regression strategy
- Evidence requirements
- Risks and contingencies
- Deliverables and schedule (only if known)
- Approval/status and limitations

Explicitly distinguish review/inspection, static analysis, unit/component, integration, system, security, performance, compatibility/usability, installation/operational testing and UAT. A test level appearing in the plan does not prove it was executed.

### 8.6 Test Case Catalog

Review TC-01–TC-49 before adding cases. Preserve existing IDs/history. Assign new unique IDs (e.g. TC-050 onward) only after checking for collisions.

Each test case must include:

- Test Case ID/title
- Requirement ID(s), User Story ID(s), feature/module
- Test level/type, priority/risk, objective
- Preconditions and required role/permissions
- Test data and environment/configuration
- Detailed numbered steps
- Expected result for every significant step
- Expected database/state change where relevant
- Cleanup/rollback
- Negative/edge condition
- Evidence required
- Automation candidate (`Yes/No/Partial`)
- Current execution status
- Linked Defect ID and UAT ID
- Design/review status

Use suitable techniques: equivalence partitioning, boundary value analysis, decision tables, state transition testing, use-case testing, negative testing, role/authorization matrix, data-integrity testing and pairwise testing where appropriate.

Test cases must be executable and unambiguous. Avoid “system works correctly.”

### 8.7 Test Execution Register

Use run-based records. A test case can have multiple runs on different builds; never overwrite previous results.

Required fields:

`Test Run ID | Test Case ID | Test level | Build/commit SHA | Application version | DB schema/seed version | Environment ID | OS/browser/PHP/DB versions | Test data ID | Tester | Execution timestamp | Actual result | Status | Evidence path/link | Defect ID | Retest run reference | Notes/limitations`

Use one row per execution. Keep test design status separate from execution status. Allowed status values should be controlled and documented: `Pass`, `Fail`, `Blocked`, `Not Run`, `Not Applicable`. Preserve original source labels such as `Partial` in UAT and map them only in a separate reporting field.

### 8.8 Defect Register and Retest/Regression Matrix

Reconcile DEF-01–DEF-21 and identify their source of truth. Never renumber historical defects.

Defect fields:

`Defect ID | Summary | Description | Requirement/User Story | TC/UAT Case | Module/code path | Environment/build | Reproduction steps | Expected | Actual | Severity | Priority | Status | Reporter | Assignee | Found date | Fix commit/PR | Fixed version | Retest result/date/tester | Regression cases | Closure evidence | Customer confirmation`

Use consistent severity definitions and do not confuse severity with priority.

A fix is not verified merely because a developer says it was fixed. Link the defect to a new test run. Run related regression tests based on impact analysis. Keep `Fixed`, `Retest Pending`, `Verified`, `Reopened`, `Deferred` and `Accepted Risk` distinct. If PCG has not confirmed a fix, do not mark it PCG-accepted.

### 8.9 UAT Reconciliation

Keep UAT separate from internal testing. Include:

`Original UAT Case ID | PCG execution date | Original PCG result | PCG comment/evidence | Requirement | Internal TC | Defect ID | Fix commit | Internal retest result/date | PCG rerun result/date (if any) | Acceptance state | Outstanding action`

Preserve original PCG results even if the development team later verifies a fix. A later internal retest must not overwrite PCG's original result. If PCG has not rerun, say so.

### 8.10 Test Data Catalog

Document safe, reproducible data:

`Data set ID | Entity type | Purpose | Required state | Source/seed script | Preconditions | Expected state | Reset/cleanup | Sensitive-data classification | Owner`

Use synthetic/sample data. Never expose credentials, real customer data, payment credentials, API secrets or production personal data.

### 8.11 Environment and Configuration Register

Record actual:
- Application commit/build
- PHP version/extensions
- Apache/XAMPP version
- MySQL/MariaDB version
- Browser and version
- Operating system
- Database schema/migration scripts
- Environment variable names (never secret values)
- Payment gateway mode
- Email/map/reCAPTCHA integration configuration state
- Test URL/local host
- Hardware details if performance claims depend on them
- Known constraints

Unknown values must be marked `Unknown / Not recorded`, never guessed.

### 8.12 Installation and Compatibility Report

Reopen S6-02 and S6-05 and validate installation instructions against source. If feasible, perform a clean installation on an independent environment or clean VM/container. Record environment identifier, OS, runtime versions, steps, database import order, configuration, startup result, smoke tests, errors, resolution, tester/date and evidence.

If no independent environment is available, produce the procedure and mark execution pending. Do not invent multiple machines.

### 8.13 Performance Test Report

Inspect NFRs and implementation before choosing scenarios. Candidate measurements include page response time, DB/procedure execution time, search/filter, comparison, booking submission, concurrent requests, error rate and resource utilization.

For each measurement record tool/method, hardware/environment, build/commit, dataset size, iterations/concurrency, warm-up, raw observations, mean/median/p95 where appropriate, errors/timeouts, reproducible steps and limitations.

One manual page load does not prove high performance. If load-testing infrastructure is unavailable, perform controlled small-scale measurements and label their scope honestly.

### 8.14 Security Test Report

Prioritize risks visible in the application:

- Authentication and session handling
- Role-based access control for customer/admin/provider
- IDOR and ownership checks
- CSRF on state-changing requests
- SQL injection resistance through parameterized stored procedure calls
- XSS/output encoding
- File upload validation/access control
- Password hashing/reset flows
- Payment callback signature/amount/order verification
- Replay/idempotency behavior
- Sensitive data in logs/responses
- Secrets/configuration handling
- Authorization on AJAX/API endpoints

Use safe local test accounts and non-production sandbox settings. Never attack third-party/live systems or perform destructive tests on real data. A code review finding is not the same as a successful dynamic security test.


---

# PART IV — SOURCE-CODE RESEARCH AND AUTOMATED TESTING

## 9. Source-code inspection plan

Inspect the repository at the exact default branch and record its commit SHA before analysis.

### 9.1 First-pass repository inspection

Read at minimum:

- Root `README.md`
- `src/README.md`
- `src/.env.example`
- `src/config/`
- `src/core/`
- All controllers, models, services and relevant views
- `src/database/01_schema.sql`
- `src/database/02_seed.sql`
- All stored procedure and migration scripts
- Existing `tests/` documentation and results
- `docs/docs/SRS v1.2`
- Sprint 3–6 requirements/design documentation
- Git history/commit messages for significant implementation changes

Do not assume script numbering reveals the correct database setup order. Inspect script contents and documentation.

### 9.2 Code-to-requirement mapping

Map each in-scope feature to:
- Controller entry point
- Model method
- Service/integration
- View
- Database procedure/table
- Authorization rule
- Relevant test case

Prioritize these workflows:

1. Registration/login/session/logout.
2. Customer vs Admin vs Provider authorization.
3. Tour visibility and approval/version workflow.
4. Tour search/filter/compare.
5. Booking creation and seat capacity.
6. Price calculation, package/options and voucher.
7. VNPay sandbox callback and signature verification.
8. VietQR payment and manual reconciliation.
9. Booking expiration and seat release.
10. Change/cancellation/refund handling.
11. Provider payout and account verification.
12. Reviews/comments and moderation.
13. Operational settings.
14. Stored procedure/database integrity.

### 9.3 Database review

Inspect all SQL scripts and establish the actual setup/migration sequence. Create a database inventory:

`Table | Purpose | PK/FK | Unique constraints | Important indexes | Sensitive columns | Related procedures | Related models | Requirements | Tests`

Review stored procedures for parameter validation, transaction boundaries, locking/concurrency, error signaling, duplicate submission/idempotency, data ownership, state transitions, capacity/price calculations, rollback behavior and race conditions.

Never run schema/migration scripts against a real or shared database. Use a disposable local test database.

## 10. Automated testing strategy

The repository documentation currently states that no automated test suite is present. Verify the current branch before acting.

### 10.1 Choose a suitable framework only after inspection

The application is described as a custom PHP 8.2 MVC project without Composer/framework dependencies. First inspect PHP version, extensions, dependencies, CI configuration and developer workflow.

**Option A — PHPUnit**
- Prefer if Composer can be introduced safely and the team can run it consistently.
- Add only necessary development dependencies.
- Pin compatible versions.
- Add `composer.json` only after checking project constraints.
- Do not add development dependencies to production runtime unnecessarily.

**Option B — Lightweight PHP CLI test harness**
- Use if the project must remain Composer-free.
- Implement deterministic assertions and a non-zero exit code on failure.
- Keep test code outside the production web root.
- Document exact commands and prerequisites.

**Option C — Integration test scripts**
- Use for stored procedure/database workflows that cannot be tested as pure unit tests.
- Require a disposable test database and seeded synthetic data.
- Include cleanup/reset scripts.
- Make environment requirements explicit.

Combine approaches if justified. Do not claim unit coverage for tests that only exercise HTTP pages or manual workflows.

### 10.2 Test layers to implement

**A. Unit tests**

Prioritize isolated business logic that can be tested without a live payment provider:

- Price/fee calculation
- Voucher eligibility and discount boundaries
- Booking total calculation
- Seat/capacity validation helpers
- Booking deadline logic
- Payment callback signature/amount validation helpers
- State transition rules
- Review eligibility
- Provider payout calculation
- Input normalization/validation helpers

If logic is embedded in controllers or SQL procedures, identify the difficulty and propose a safe test seam. Refactor only where necessary and preserve behavior.

**B. Integration tests**

Test interactions among:
- Controller/model/database
- PDO and stored procedures
- Booking and capacity
- Payment and booking state
- Expiration and seat release
- Provider ownership and data access
- Review moderation and public visibility

Use a test database. Never mutate a shared/production database.

**C. HTTP/functional tests**

Where feasible, test route availability, authentication requirements, role authorization, form validation, CSRF rejection, HTTP status/redirect, JSON response contract and error handling.

If no safe HTTP test framework is feasible, document manual procedures and the reason.

**D. Static checks**

Evaluate tools compatible with PHP 8.2, such as:
- `php -l`
- PHP_CodeSniffer or equivalent
- PHPStan/Psalm only if dependency setup is justified
- Secret scanning and dependency checks where available

Do not report a tool as run without actual output and version details.

### 10.3 Minimum automated test candidates

Create a prioritized inventory, subject to code inspection and approved business rules:

| Area | Example checks |
|---|---|
| Price calculation | Adult/child quantities, options, surcharge, voucher, rounding, zero/negative quantities |
| Booking deadline | Before/at/after booking cutoff, departure cutoff, timezone consistency |
| Capacity | Available seats, exactly full, over capacity, duplicate/concurrent booking |
| Booking state | Allowed/forbidden transitions; no confirmation before valid payment |
| VNPay | Valid/invalid signature, wrong amount/order, duplicate callback, tampered fields |
| VietQR | Eligibility boundary, duplicate reconciliation, wrong amount, pending state not auto-paid |
| Voucher | Valid, expired, inactive, usage limit, minimum spend, invalid code |
| Authorization | Anonymous/customer/admin/provider role matrix; cross-account ID manipulation |
| Tour approval | Draft, pending, approved, rejected, revision pending, public visibility |
| Change/cancel | Eligibility, policy boundary, duplicate request, refund state |
| Provider payout | Service fee, refund deduction, duplicate payout prevention, unverified bank account |
| Reviews/comments | Booking eligibility, moderation state, public visibility and ownership |
| CSRF | Missing/invalid token rejected on state-changing requests |
| Stored procedures | Parameter boundaries, rollback, integrity and duplicate handling |

Do not assume these behaviors are implemented. Derive expected results from approved SRS/business rules and actual implementation. If implementation conflicts with specification, record a finding/defect or decision; do not change expected results merely to match a bug.

### 10.4 Automation implementation rules

- Create a dedicated branch such as `qa/automated-test-suite`.
- Keep test code in a clear folder such as `tests/automated/`.
- Never put test credentials or secrets in Git.
- Use `.env.example` placeholders and test-only configuration.
- Do not change production configuration to make tests pass.
- Use synthetic data.
- Make setup/teardown repeatable.
- Ensure failures return a non-zero process exit code.
- Include a test README with exact commands.
- Save machine-readable output (JUnit XML/JSON) if practical.
- Save raw output and execution metadata.
- Do not hide flaky tests or silently skip failures.
- Mark skipped tests and reasons.
- Add CI only if it can run safely and consistently without secrets or production dependencies.
- Mock/stub external payment, SMTP and map integrations for deterministic unit tests; document sandbox integration tests separately.

### 10.5 Source-code changes and regression control

The primary task is quality assurance, not feature development.

- Do not refactor large areas merely to make tests easier.
- Do not change business behavior without a verified defect and documented rationale.
- For every production-code fix, provide defect/finding ID, affected requirement, before/after explanation, changed files, test proving the fix, regression tests and commit/PR reference.
- Use pull requests for review.
- Never commit `.env`, API keys, payment secrets, real credentials or personal data.
- Never reset, drop or overwrite a database without explicit approval and a verified disposable test environment.

---

# PART V — CONSISTENCY, METRICS AND EVALUATION

## 11. Cross-document consistency audit

Compare at minimum:

1. Product name and project scope.
2. Team/member names and roles.
3. Technology stack and versions.
4. Architecture and directory structure.
5. SRS version and requirement counts.
6. User Story range and CR history.
7. Tour counts and data snapshots.
8. Booking/payment states and business rules.
9. Test Case counts and statuses.
10. UAT Case counts and results.
11. Defect IDs, severity and closure states.
12. Sprint dates and project timeline.
13. Installation prerequisites.
14. Database schema/procedure versions.
15. Repository commit/version.
16. Screenshot/evidence dates.
17. Report claims versus supporting artifacts.

For each mismatch record source A and locator, source B and locator, difference, authoritative source and rationale, required correction, approval requirement and resolution status.

Do not automatically treat the newest timestamp as authoritative. Consider approved baselines, stakeholder acceptance and source ownership.

### 11.1 Special rule: changing project data counts

If a metric such as the number of public tours differs between documents, do not simply replace all values with one number.

Determine the date/time of each snapshot, whether it represents a different UAT round, whether records were added/removed/approved, whether it is a total or filtered subset, and whether the report describes a historical or current state.

A prior project discussion explained a 29 vs 31 public-tour discrepancy as two additional tours arising across two UAT rounds (PCG and internal). Reopen the records and confirm this before using it. If confirmed, preserve the historical counts with dates/context and state the current total separately. Do not flatten a legitimate time-based change into a false inconsistency.

### 11.2 Special rule: CR2

The project owner previously clarified there is no separate CR3. A document saying CR3 due to an earlier mistake should be corrected to CR2 only after verifying the exact record. User Stories 25–39 were described as additional User Stories under CR2. Confirm this against the approved CR2 and backlog before updating any IDs or wording.

## 12. Quality Metrics Dictionary

Create a metric dictionary before building dashboards.

Potential metrics:

**Test design and coverage**
- Requirement coverage = in-scope requirements linked to at least one test / total in-scope requirements × 100.
- User Story coverage = in-scope stories linked to at least one test / total in-scope stories × 100.
- Test design completeness = reviewed and complete test cases / total test cases × 100.

**Execution**
- Execution rate = executed test cases / test cases scheduled for that run × 100.
- Pass rate = Pass / (Pass + Fail) × 100.
- Fail rate = Fail / (Pass + Fail) × 100.
- Blocked rate = Blocked / scheduled cases × 100.
- Not-run rate = Not Run / scheduled cases × 100.

Always state denominator and explicitly handle `Blocked`, `Not Run`, `Partial` and `Not Applicable`. Never calculate pass rate by treating Partial as Pass.

**Defects**
- Defect density only if a valid size denominator exists.
- Defect distribution by severity/module/requirement.
- Defect reopen rate.
- Defect aging.
- Mean time to resolve only if timestamps are reliable.
- Defect leakage only if post-release defects can be reliably identified.

**Reliability/performance/security**
- Response-time statistics with controlled conditions.
- Error rate.
- Availability only if monitoring data exists.
- Security findings by severity and verification state.
- Data-integrity violations found in controlled tests.

**Process/QA**
- Review coverage.
- Review finding closure rate.
- Change impact traceability.
- Configuration audit findings.
- Nonconformance closure rate.

For every metric state formula, denominator, source fields and limitations. Avoid unsupported targets. Distinguish historical values from supplementary measurements.

## 13. Quality Evaluation Report

Create a structured evaluation, not a marketing summary.

Suggested sections:

1. Evaluation purpose and scope.
2. Product/version evaluated.
3. Quality model/characteristics selected.
4. Evidence sources and confidence.
5. Functional suitability.
6. Reliability and data integrity.
7. Performance efficiency.
8. Security.
9. Usability.
10. Compatibility/installability.
11. Maintainability/testability.
12. Defect and UAT analysis.
13. Residual risks and limitations.
14. Conclusions by quality characteristic.
15. Recommended corrective/preventive actions.

For each characteristic include evaluation question, relevant requirement(s), method, evidence, result, limitations, confidence level and recommendation.

Do not provide an overall numeric quality score unless a transparent weighting model is defined and approved. A narrative assessment may be more defensible than false precision.

## 14. Root cause analysis and corrective/preventive actions

Use 5 Whys, fishbone or another justified technique for high-impact recurring issues.

For each analysis record problem statement, impact, evidence, contributing factors, root-cause hypothesis, validation, corrective action, preventive action, owner, proposed due date, verification method and closure evidence.

Do not assert a root cause merely because it sounds plausible. Mark unvalidated causes as hypotheses.

---

# PART VI — EXECUTION PRIORITIES AND ACCEPTANCE GATES

## 15. Priority levels

### P0 — Critical integrity and baseline blockers

1. Preserve baseline and record current versions/commit.
2. Inventory the entire Drive folder and repository.
3. Resolve root README versus `src/README.md` drift.
4. Reconcile SRS v1.2 and CR2 baseline.
5. Reconcile test documentation and the 64-case internal run claims.
6. Verify PCG UAT 64-case results and separate them from internal retest.
7. Reconcile DEF-01–DEF-21.
8. Identify the source of truth for current feature scope and business rules.

### P1 — Core evidence package

1. SQA Plan.
2. Quality Objectives and acceptance criteria.
3. SQA review/audit checklists and records.
4. RTM Master.
5. Master Test Plan.
6. Test Case Catalog and review.
7. Test Execution Register.
8. Defect Register and Retest/Regression Matrix.
9. UAT Reconciliation.
10. Environment and Test Data Catalog.

### P2 — Technical quality evidence

1. Automated unit tests.
2. Database/integration tests.
3. HTTP/authorization/CSRF tests.
4. Static checks.
5. Security verification.
6. Performance measurement.
7. Installation/compatibility verification.
8. Reproducible test evidence and CI, if feasible.

### P3 — Evaluation and reporting readiness

1. Quality Metrics Dictionary and dashboard.
2. Root Cause Analysis.
3. Corrective/Preventive Action Register.
4. Quality Evaluation Report.
5. Final cross-document audit.
6. Report Readiness Checklist.

## 16. Definition of Done for each artifact

An artifact is complete only when:
- It has a clear purpose and scope.
- It uses correct, consistent project terminology and IDs.
- It is based on inspected source records.
- Every material claim has a source locator or is labelled analysis/proposal.
- It does not contradict another authoritative artifact.
- It has owner, version, date and status.
- Tables are complete and readable.
- Formulas/calculations are independently checked.
- Links and references work.
- Historical evidence is separated from new evidence.
- It has been reviewed for unsupported claims.
- It is stored in the working area without overwriting the baseline.

## 17. Final report-readiness gate

Label the package **Ready for SQA/QC Report Writing** only if all items are satisfied or explicitly accepted as limitations.

### Governance and planning
- [ ] Baseline inventory is complete.
- [ ] SQA Plan accurately distinguishes historical vs proposed activities.
- [ ] Quality objectives and measurement definitions exist.
- [ ] Roles/responsibilities are consistent.
- [ ] Review/audit checklists and findings are documented.

### Requirements and design
- [ ] SRS/backlog/CR baseline is confirmed.
- [ ] RTM covers all in-scope requirements or explains every gap.
- [ ] Design/code/database mapping exists for major functions.
- [ ] Requirement/design inconsistencies are resolved or logged.

### Testing
- [ ] Test Plan aligns with actual scope.
- [ ] TC-01–TC-49 are preserved and reviewed.
- [ ] New cases have unique IDs and rationale.
- [ ] Execution status is based on actual runs.
- [ ] Internal testing and PCG UAT are separated.
- [ ] Evidence links are valid and traceable.
- [ ] Environment and commit/build are recorded.

### Defects and UAT
- [ ] DEF-01–DEF-21 are reconciled.
- [ ] Every fix claim has a retest reference or is labelled unverified.
- [ ] Original PCG UAT results are preserved.
- [ ] Later internal retests are separate from PCG confirmation.
- [ ] Open/blocked/accepted-risk items are visible.

### Technical evidence
- [ ] Automated test suite exists or feasibility limitation is documented.
- [ ] Test commands are reproducible.
- [ ] Test outputs are saved.
- [ ] Static/security/performance/install checks are reported honestly.
- [ ] No secrets or personal data have been committed.

### Evaluation
- [ ] Metrics dictionary defines formulas and denominators.
- [ ] Dashboard values trace to raw records.
- [ ] Quality evaluation includes limitations and confidence.
- [ ] Root cause and corrective actions are evidence-based.

### Final audit
- [ ] Cross-document consistency audit is complete.
- [ ] No stale README or contradictory scope statements remain.
- [ ] No unsupported claims or fabricated evidence remain.
- [ ] Baseline originals remain unchanged.
- [ ] Change log and final inventory are complete.

If any critical item is not satisfied, use **Conditionally Ready** or **Not Ready**, explain why and list blockers. Do not award 100% merely because all planned files exist.

---

# PART VII — REQUIRED FINAL HANDOFF

## 18. Final outputs

At completion, provide:

1. Baseline Inventory.
2. Evidence Gap Analysis.
3. Cross-Document Consistency Register.
4. SQA Plan.
5. Quality Objectives and Metrics Dictionary.
6. SQA Review/Audit Pack with actual supplementary findings.
7. RTM Master.
8. Master Test Plan.
9. Test Case Catalog (existing cases plus justified additions).
10. Test Execution Register (historical and new runs separated).
11. Defect Register.
12. Retest/Regression Matrix.
13. UAT Reconciliation (original PCG results preserved).
14. Test Data and Environment Catalogs.
15. Automated Test Suite, setup, commands and actual output.
16. Security/Performance/Installation Reports, only to the extent verified.
17. Quality Evaluation Report.
18. Root Cause and Corrective/Preventive Action Register.
19. Final Documentation Audit.
20. Report Readiness Checklist.
21. Change Log.
22. Source-code branch/PR summary.

For every output state file path/link, status (`Complete`, `Partial`, `Blocked`, `Not Started`), source materials, new evidence, validation performed and limitations.

## 19. Final response format

### A. Executive summary
- Overall readiness: Ready / Conditionally Ready / Not Ready
- Main achievements
- Main unresolved risks

### B. Deliverable status
A table of all outputs and status.

### C. Source-code changes
- Branch and PR
- Files changed
- Automated tests added
- Commands executed
- Test results
- Commit SHA(s)

### D. Evidence integrity statement
Explicitly state which evidence is historical, which was generated during this assignment, which remains unverified and which activities were not performed.

### E. Remaining decisions
List only decisions requiring project-owner approval.

### F. Report-writing recommendation
State which report chapters can now be written, which require caveats and which still lack evidence.

---

# PART VIII — EXECUTION PROMPT

## 20. Begin work now

You are now the lead SQA/QC documentation and test-engineering agent for LocalTour.

Start with Phase 0 and Phase 1. Do not immediately rewrite documents. Inspect the Drive folder recursively and the GitHub repository at its current commit. Build the baseline inventory and evidence gap analysis first.

Then proceed through P0, P1, P2 and P3 in order. You are expected to perform substantive work, not merely provide recommendations.

You may create working copies and new supplemental documents. You may create a dedicated Git branch and add automated tests. You may make narrowly scoped source-code fixes only when a verified defect justifies them and the fix can be safely tested. Do not modify original baseline documents or the default branch directly.

If a connector or file is inaccessible:
- State exactly which source could not be accessed.
- Do not pretend to have read it.
- Continue with accessible independent sources.
- List the specific files/permissions needed from the project owner.

Before any destructive, irreversible, externally visible or baseline-overwriting change, stop and request explicit approval.

**Completion standard:** A future reviewer must be able to trace every important quality claim from the report, to a metric or finding, to an execution/review record, to the underlying requirement, code, database object or original project artifact.

Do not optimize for document count. Optimize for correctness, completeness, traceability, reproducibility and evidence integrity.

**Begin now with repository/Drive inventory, baseline preservation and the evidence gap analysis.**
