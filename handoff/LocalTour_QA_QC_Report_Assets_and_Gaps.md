# LocalTour QA/QC Report — What Exists and What Remains

- Assessment date: 2026-12-03 (UTC+7).
- Purpose: practical writing checklist for the UEH Software Quality Assurance and Quality Control course report.
- Status: **Ready to draft; corrections and consolidation needed before submission.**
- Handoff: [v1.3](HANDOFF_LocalTour_SQA_QC_v1.3.md).
- Report template: [MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx](MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx).

The existing package supplies substantial evidence. The report still needs a coherent explanation linking quality requirements, preventive activities, test design, observed results, defect repair and process improvement. A completed academic report may honestly conclude that formal product acceptance remains pending.

## 1. Basis and boundaries of this assessment

All five supplied lecture PDFs were read, including relevant embedded diagrams: 211 pages in total. The UEH template, working QA/QC records, training reports and selected raw outputs were also inspected. This was a file/evidence audit, not a fresh application test campaign or a visual-layout review of the final Word report.

Use these sources in order of their actual authority:

1. Explicit lecturer requirements and supplied report template.
2. Course learning objectives and lecture material for topic alignment.
3. Approved LocalTour SRS/backlog/change baseline and acceptance criteria for product claims.
4. Actual versioned test/review records and raw evidence for results.
5. Local execution prompts/master plan as working guidance, not an invented lecturer rubric.

No detailed grading rubric, report page limit, exact tool count or compulsory repair-run count was found in the supplied PDFs. Recommendations below are marked separately from the template structure and product acceptance requirements.

## 2. What you already have

Paths in this table are relative to `LocalTour_SQA_QC_Working/` unless stated otherwise. Presence is not a claim that every record is current or independently approved.

| Area | Existing assets | How they support the report | Remaining qualification |
| --- | --- | --- | --- |
| Project context | Original project report, requirements/design documents, source snapshot | Introduce LocalTour, users, architecture and risks | Original final report is for IT Project Management, not this QA/QC course |
| Baseline and consistency | `00_Project_Control/` inventory, gap analysis, consistency register, change/decision logs | Establish scope, provenance and documentation findings | Record current reference/training/recovery builds separately |
| SQA planning | `01_SQA_Planning/` plan, objectives, responsibilities, reviews/checklists, NC register | Explain prevention, governance and QA responsibilities | Plan is retrospective/supplementary; some tool statuses are obsolete |
| Requirements and design | `02_Requirements_and_Design_Quality/` RTM, baseline history, review/audit records | Link requirements to implementation and tests | Repair coverage calculation and requirement-ID drift |
| QC planning | `03_QC_Test_Management/` plan, catalog, data/environment records, tool scripts | Explain test scope, methods and reproducibility | Catalog and execution summaries need consolidation |
| Test execution | `05_Evidence/` PHP, HTTP/DB, Postman, Selenium, JMeter and SonarQube outputs | Support actual results with reproducible evidence | Different builds, suites and counting units must remain separate |
| Historical defects/UAT | Defect register, retest matrix and UAT reconciliation | Preserve original development and PCG results | Internal retests do not replace PCG acceptance |
| Training repair cycle | `07_Training_Repair_Cycle/ROUND_01`, `ROUND_02`, `FINAL_VERIFICATION` | Explain discovery, prioritization, fixes, retest and regression | Disclose deliberate seeds and AI-assisted roles; qualify independence |
| Quality evaluation | `04_Metrics_and_Quality_Evaluation/` dictionary, dashboard, RCA, CAPA, evaluation report | Interpret results and recommend prevention | Dashboard/evaluation do not yet consolidate latest evidence |
| Completion audit | `06_Final_Audit/` readiness/open gaps/final audit | Assess exit criteria and residual limitations | Reconcile totals and obsolete blockers |
| Diagrams | `03_QC_Test_Management/Tools/LocalTour_QA_QC_Workflow.drawio` and baseline architecture/ERD diagrams | Illustrate workflow and relevant system structure | Select and explain useful figures; a large appendix alone is insufficient |

## 3. Required supplied report structure and chapter writing map

Keep the five chapter titles from the UEH template. Its unrelated sample paragraphs, names, percentages and project-management descriptions are placeholders, not LocalTour facts.

### Chapter 1 — TỔNG QUAN VỀ HỆ THỐNG VÀ CHẤT LƯỢNG PHẦN MỀM

Existing sources: project background, architecture/design records, baseline inventory, course overview.

Still to write:

- [ ] Concise LocalTour introduction: users, core workflows, architecture and evaluated scope.
- [ ] Quality problem statement: why pricing, capacity, access control, payments and trustworthy information matter.
- [ ] Explain QA versus QC through activities actually performed on this project.
- [ ] Explain errors, defects and observed failures using a real training example.
- [ ] State the selected quality model and terminology. Connect relevant ISO 9126/McCall teaching to the model used in the evaluation without mixing labels or editions silently.
- [ ] Disclose the controlled training setup, reference/legacy/recovery builds and historical versus supplementary evidence.

### Chapter 2 — YÊU CẦU CHẤT LƯỢNG VÀ KẾ HOẠCH QA/QC

Existing sources: SQA/Test Plans, objectives, roles, requirements baseline, environment/data records, source project schedule/effort records.

Still to write:

- [ ] Scope/commit baseline and explicit exclusions, with unresolved CR2 approval evidence disclosed.
- [ ] Quality objectives matrix: requirement, measurable condition, method, evidence and decision rule.
- [ ] QA/QC responsibilities, escalation and actual approval authority, adapted to a small team.
- [ ] Schedule and resources for reviews, testing, retests and release checks; label reconstructed history and future proposals.
- [ ] Entry, suspension/resumption and exit criteria where applicable.
- [ ] Contract/scope feasibility review adapted to a student/internal project: requirements, commitments, resources, customer/PCG availability and risks.
- [ ] Configuration/document controls: controlled items, baselines, change approval, release identification, retention and backup responsibilities.
- [ ] Risk-to-test prioritization and rationale for selected tools and test scope.

### Chapter 3 — PHÂN TÍCH VÀ ĐÁNH GIÁ CHẤT LƯỢNG PHẦN MỀM

Existing sources: requirement/design/code/DB reviews, quality evaluation, metrics, security/performance reports, static-analysis outputs.

Still to write:

- [ ] Quality-characteristic assessment with requirement, method, observed result, source and limitations for each characteristic.
- [ ] Formal review/inspection/walkthrough distinctions; describe only the review methods actually used.
- [ ] Actual review inputs, reviewers/roles, findings, decisions and corrective follow-up. Do not fabricate attendees or approvals.
- [ ] Corrected requirement design coverage plus separately reported execution/passing coverage.
- [ ] Performance analysis with environment, dataset, workload, percentile method and browser/API measurement distinctions.
- [ ] SonarQube results, gate configuration limitations and disposition of eight residual findings.
- [ ] A selected code function's control-flow/complexity example, if adopted to demonstrate the taught structural-analysis technique.
- [ ] Balanced conclusions by characteristic; do not invent an overall quality score.

### Chapter 4 — KIỂM SOÁT CHẤT LƯỢNG VÀ QUẢN LÝ LỖI

Existing sources: case catalog, scripts, raw outputs, defect reports, repair commits, retest/regression reports, UAT reconciliation.

Still to write:

- [ ] Worked test-design examples: pricing/boundaries, logical conditions, security and important state changes.
- [ ] Test inputs and expected results derived from requirements, not solely from reference-build parity.
- [ ] Separate results by build, round, tool and counting unit.
- [ ] Final catalog-case status table with evidence links and explicit untested steps.
- [ ] Training defect distribution, severity versus priority, root causes, repair references, retests and regression scope.
- [ ] Explain forty seed-level faults versus twelve grouped defect records. A complete detection claim needs the seed-to-defect traceability; do not expose restricted instructor material without authority.
- [ ] Explain the actual stopping decision and the limited scope of “zero new regressions.”
- [ ] Preserve historical PCG results and distinguish internal verification from acceptance.

### Chapter 5 — GIẢI PHÁP CẢI TIẾN VÀ KẾ HOẠCH TRIỂN KHAI

Existing sources: RCA/CAPA, nonconformances, consistency findings and residual risks.

Still to write:

- [ ] Prioritized improvements tied to observed findings, including documentation drift and fixture/environment problems.
- [ ] Implementation table: action, owner, effort/cost basis, dependencies, target date, success measure and closure evidence.
- [ ] Cost-of-quality analysis: prevention, appraisal and failure-related effort/cost, with clearly labelled estimates and unavailable data.
- [ ] Explain selected standards/process practices and how they fit a small team; avoid unsupported certification or CMMI maturity claims.
- [ ] Sustainable maintenance approach: regression checks after changes, dependency/tool updates, release checks and backup/restore verification.
- [ ] Proposed handling of external integrations, PCG UAT and other remaining acceptance gaps.

### Conclusion and submission matter

- [ ] Conclusion follows the actual evidence: local training outcome and pending product acceptance are separate decisions.
- [ ] Correct cover/course information, actual members and actual contributions.
- [ ] Introduction, contents, figure/table lists and abbreviation list as required by the template.
- [ ] References and in-text citations to lectures, standards/books actually consulted, and project artifacts. Do not imply access to a book merely because the syllabus lists it.
- [ ] Appendix/evidence index, reproducible commands, evaluated build metadata and limitations.
- [ ] AI assistance and role disclosure where relevant or required.
- [ ] Presentation/defence material: methodology, selected examples, results, limitations and improvement decisions.

## 4. Corrections required before final submission

The table below records the original audit findings. See the [03 December P0 follow-up](LocalTour_SQA_QC_Working/06_Final_Audit/P0_Followup_2026-12-03.md) for completed corrections, current case counts and the dependencies that remain before revising the Word draft.

Do not silently rewrite original Round 1/Round 2 evidence. Use dated supplements and updated working summaries.

| Priority | Issue | Required correction or explanation |
| --- | --- | --- |
| P0 | RTM coverage formula population | `Coverage_Summary` uses rows 4:49: 46 FR rows including duplicates, no NFRs. NFR rows are 59:68. Count distinct requirements and verify formulas against the 36 FR/10 NFR baseline. |
| P0 | Requirement mapping drift | Resolve training maintainability `NFR-09` versus master `NFR-08` against the SRS. Review other training mappings before quoting coverage. |
| P0 | Final test-case status population | Main register ends at QA-28 and catalog statuses are stale. Produce a build-specific final table for TC-01–TC-49 without inferring untested steps from aggregate passes. |
| P0 | Completion tally | Workbook has 24 “Đạt…” labels and eight unmet/partial, while audit says 23/32 and nine unmet. Define conditional-status treatment before recalculating. |
| P0 | SonarQube and residual issues | Gate output is `OK` with no listed conditions. Eight findings remain open. Explain gate meaning and residual risk; do not claim an issue-free product. |
| P0 | Developer evidence integrity | QA hashes: 46/46 match. Developer hashes: 24/25 match. Investigate DEV-EV-R1-008 before claiming complete package integrity. |
| P1 | Obsolete summaries | Update the consolidated assessment to incorporate Gate 4, actual load testing, runtime checks and Edge workaround; preserve original chronological reports. |
| P1 | HTTP/DB final result wording | Raw Round 2 is 50/51, followed by a successful targeted TC-38 retest. Describe combined evidence, not a new full 51/51 execution. |
| P1 | Incompatible test totals | Final Postman: 29 assertion testcases/15 requests. Final PHP: eight passes/one integration skip. Earlier 19-pass suite is a different recorded suite/version. |
| P1 | Percentile calculation | Recovery raw JTL nearest-rank p95 is 48 ms; report states 46 ms. Document/reconcile method before quotation. |
| P1 | Performance requirement interpretation | GET API load-test timing does not establish browser main-content rendering under the NFR. Report the two separately. |
| P1 | Provenance and package boundary | Record the builds, suite versions, evidence categories and submission version. Latest training/course files are not yet committed in the parent repo. |

## 5. Existing results that can be used with accurate scope labels

| Evidence | Supported interpretation | Avoid claiming |
| --- | --- | --- |
| Reference-build consolidated TAP outputs | HTTP/DB 23/23, browser 16/16, booking 5/5 recorded in separate suites | These totals equal distinct full catalog cases or training-build results |
| Training repair reports and retests | Twelve logged training defects reported verified after one developer repair run, with documented limitations | All possible faults in the application were found or all product acceptance criteria passed |
| Round 2 HTTP/DB plus Gate 4 | 50/51 original execution plus successful targeted TC-38 verification | A fresh complete 51/51 run was executed |
| Final Postman XML | 29 assertion testcases with no failures/errors, across 15 requests | 29 independent business workflows |
| Final PHP log | Eight passing tests and one skipped DB integration check in that suite | The earlier 19-test supplementary suite was rerun unchanged |
| Recovery JMeter JTL | 150 samples, zero reported request errors, mean about 20 ms for the selected workload | Proven production capacity, browser render compliance, or full-system stress endurance |
| Gate 4 Edge JSON | Six smoke routes passed in the documented headless environment | Full cross-browser, role and transaction coverage |
| SonarQube JSON | Gate status OK as configured; eight open findings remain | No bugs, no vulnerabilities or meaningful threshold checks without gate configuration evidence |
| SHA-256 indexes | 46 indexed QA files matched during the audit | Every file in all evidence folders has proven integrity |

## 6. Acceptance gaps versus report-writing gaps

These do not require fabricated closure before writing the course report:

| Remaining item | Treatment in the report |
| --- | --- |
| PCG UAT rerun/sign-off and acceptance decision | Explicitly pending; preserve original results and separate internal retests |
| VNPay/VietQR/SMTP/OAuth external integration evidence | State what was local, stubbed, historical or untested; identify prerequisites for later verification |
| Independent-machine installation evidence | Local installation is evidenced; broader multi-machine claims remain unsupported |
| Formal CR2 approval record | Record missing approval evidence and its impact |
| Full recovery, usability, browser/role combinations | State actual coverage and remaining cases; do not mark complete from smoke results |
| Eight residual SonarQube findings | Track and assess disposition separately from the twelve training defect closures |

If no further tests are performed, finish the report with the limitations and pending acceptance decision clearly stated. Do not turn recommendations into invented completed activities.

## 7. Course alignment reference map

Page numbers below refer to PDF page positions, not printed slide numbers.

| Course source | Relevant pages | Use in writing |
| --- | --- | --- |
| [Course introduction](<1.1 Gioi thieu mon hoc.pdf>) | 2–3, 6–7 | Learning objectives, standards/improvement, references and group assessment |
| [QA/QC overview](<1.2. Tongquan-SQA_QC (1).pdf>) | 19–31, 32–46 | Quality models, roles, defects/failures, QA/QC activities |
| [Quality planning](Chuong2_LenKeHoach.pdf) | 5–19, 20–37, 39–45 | SQA components, costs/metrics, scope feasibility, plans and resources |
| [Quality techniques](03-CacThanhphan-Chatluong-Phanmem.pdf) | 4–16, 18–29 | Lifecycle tailoring, verification/validation, review preparation/decisions/follow-up |
| [QA/QC tools](Chuong_4_SQA_Congcu.pdf) | 5–38, 45–69, 71–81 | SQA/test/SCM plans, audits, tools, test design, structural analysis |

The introduction outlines nine course topics, while the supplied detailed lecture decks focus on the introductory/planning/techniques/tools material, with SCM also embedded in the tools deck. Do not imply that detailed later-module lecture files were supplied or reviewed.

## 8. Suggested execution order

1. [ ] Fix/reconcile the P0 evidence and calculation issues in working copies or dated supplements.
2. [ ] Freeze the report's evaluated scope/builds and produce the final case-level result table.
3. [ ] Write Chapters 1–2 using the baseline, objectives and actual process history.
4. [ ] Write Chapters 3–4 using reconciled results and a few detailed examples.
5. [ ] Write Chapter 5 with quality costs and a measurable improvement roadmap.
6. [ ] Complete conclusions, references, actual contributions, appendix index and disclosure.
7. [ ] Cross-check every headline figure against its source and counting unit.
8. [ ] Check the final Word layout, contents, citations and evidence links.
9. [ ] Prepare the group presentation and defence explanations.

Completion means the report is consistent, traceable and honest about limitations. It does not require claiming formal acceptance that has not occurred.
