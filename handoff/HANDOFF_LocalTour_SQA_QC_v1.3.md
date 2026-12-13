# HANDOFF — LocalTour QA/QC Course Report Readiness Audit v1.3

- Date: 2026-12-03, Asia/Bangkok (UTC+7).
- Workspace: `D:\dan\qaqc\rp`.
- Workspace branch/HEAD checked: `test_1` / `c2156e97a8cf05b5286bc73315bb9069363edd0a`.
- Purpose: carry forward the completed evidence/course-material audit before writing the QA/QC course report.
- Supersedes v1.2 for report-readiness conclusions. Retain [v1.2](HANDOFF_LocalTour_SQA_QC_v1.2.md) for runtime/tooling history, subject to the qualifications below.
- Companion working checklist: [Report assets, gaps and writing plan](LocalTour_QA_QC_Report_Assets_and_Gaps.md).

## 1. User request and completed work

The user asked to inspect the existing QA/QC package, identify what is missing for a proper course report, and then check every supplied lecture PDF. The user subsequently requested this handoff and a Markdown inventory/gap document.

Completed in this conversation:

- Inspected project-control materials, SQA/test plans, review records, execution and readiness workbooks, training repair reports, selected raw results, and the existing project-management report.
- Read all pages of the five supplied course PDFs: 211 pages total. Inspected embedded diagrams on slides whose content was absent or incomplete in text extraction.
- Read the content of the UEH QA/QC report template.
- Independently checked indexed evidence hashes and selected statistics from saved raw files.
- Created only this handoff and the companion Markdown document. No application tests were rerun, historical evidence rewritten, report workbooks repaired, or external systems changed. No commit/push was requested or performed.

Do not repeat the broad audit from scratch. Use the companion document to address the identified gaps when the user authorizes further work.

## 2. Operating constraints carried forward

1. Do not capture browser screenshots without explicit user approval. Existing historical screenshots may be referenced with accurate provenance; their presence does not authorize new capture. The Gate 4 run specifically records zero screenshots, not the entire historical package.
2. Never touch MySQL port `3308`. If future runtime verification is requested, use an isolated disposable MariaDB instance on `3309` and clean up its resources afterward.
3. Preserve original repositories/snapshots, `localtour_project_legacy`, original Drive-export files, and historical Round 1/Round 2 evidence. Corrections should be dated supplements or working report artifacts.
4. Do not fabricate PCG approvals, review attendees, external integrations, costs, testing rounds, or executed coverage.
5. Keep tokens, passwords and live `.env` contents out of deliverables and Git.
6. Commit/push only if explicitly instructed. Existing untracked files belong to the user's work and must be preserved.

Edge host workaround and runtime locations remain documented in v1.2. No runtime work is needed merely to write these documents.

## 3. Authoritative course inputs now available

| Source | Pages | Use |
| --- | ---: | --- |
| `1.1 Gioi thieu mon hoc.pdf` | 8 | Learning objectives, course outline, assessment, references |
| `1.2. Tongquan-SQA_QC (1).pdf` | 48 | QA/QC, quality models, roles, error/defect/failure distinctions |
| `Chuong2_LenKeHoach.pdf` | 45 | Contract/scope review, quality planning, resources, risks, costs |
| `03-CacThanhphan-Chatluong-Phanmem.pdf` | 29 | Lifecycle, verification/validation, formal reviews, inspections, walkthroughs |
| `Chuong_4_SQA_Congcu.pdf` | 81 | Plans, audits, SCM, test cases/tools, control flow and complexity |
| `MAU_DO_AN_HOC_PHAN_SQA_QC_UEH.docx` | — | Required supplied report structure and front/back matter |

Use the template's five chapter titles, not the earlier suggested seven-chapter outline. The template includes leftover project-management descriptions and unrelated examples; replace those placeholders. The old `Nhóm01_Quản Lí Dự Án CNTT/Báo cáo cuối kì/Nhóm01.docx` is an IT Project Management report (INF509016), useful as background rather than the QA/QC submission structure.

No detailed chapter-level grading rubric was found in these inputs. The introduction lists final group assessment as “Phản biện Kín” 20% and group presentation 30%, together 50% of the course. Lecture topics are not automatically mandatory standalone deliverables. No supplied PDF specifies exactly eight tools, three repair runs, a screenshot count, or a report page count.

## 4. Current assessment

**Ready to draft; evidence reconciliation is required before final submission.** Existing material is substantial, especially execution and defect repair. Stronger explanation is needed for quality costs, lifecycle/reviews, configuration governance, standards application and measurable improvement planning.

Keep separate:

- Historical LocalTour development/testing and PCG UAT.
- Supplementary verification of the reference application.
- Controlled defective training build and recovery cycle.
- Proposed future process improvements.

The local training repair outcome does not establish formal product acceptance. Missing PCG sign-off and external integration tests can remain explicitly documented limitations in a completed course report.

## 5. Findings that must survive the handoff

| ID | Finding | Required handling |
| --- | --- | --- |
| AUD-01 | `RTM_Master.xlsx`, `Coverage_Summary`, uses rows 4:49. They contain 46 FR entries including duplicates and no NFRs; NFRs are in rows 59:68. | Count distinct requirements over the correct population; separate design coverage from executed/passing coverage. |
| AUD-02 | Training mappings label maintainability `NFR-09`, while master RTM labels maintainability `NFR-08` and recovery/logging `NFR-09`. | Reconcile against the actual SRS before publishing mappings. |
| AUD-03 | Main execution register stops at QA-28; catalog/RTM supplementary statuses are stale relative to later runs. Round 1 prose does not provide an unambiguous final status for every catalog case. | Build a final case-by-case, build-specific assessment with evidence and untested steps. |
| AUD-04 | Final audit says 23/32 satisfied and nine unmet. Workbook has 24 statuses beginning “Đạt” and eight unmet/partial. | Define treatment of conditional statuses, including CHK-15, and recompute. This is a textual tally, not a new acceptance verdict. |
| AUD-05 | Main SQA plan, test plan, quality evaluation/open gaps and final verification retain obsolete tool blockers. | Publish a dated consolidated update referencing Gate 4; preserve historical results. |
| AUD-06 | Round 2 raw HTTP/DB result is 50/51; Gate 4 separately passes TC-38. | Describe a combined final assessment, not a newly executed full-suite 51/51 run. |
| AUD-07 | Final Postman XML contains 29 assertion testcases across 15 requests. Final PHP log has eight passes plus one skipped integration test; earlier suite reports 19 passes. | State counting units and suite/build provenance. Do not combine unlike totals. |
| AUD-08 | SonarQube recovery gate JSON is `OK` with `conditions: []`; issue JSON still has eight open findings (five bugs, two code smells, one vulnerability). | Record gate configuration/limitations and disposition of residual findings. “12 training defects verified” does not mean zero issues in the product. |
| AUD-09 | Recovery JTL nearest-rank p95 is 48 ms; summary says 46 ms. | Identify the percentile method and reconcile. Keep GET API timing distinct from browser content-render timing. |
| AUD-10 | All 46 QA-indexed evidence hashes match. Developer evidence index matches 24/25; `DEV-EV-R1-008`, `before_jmeter_console.log`, mismatches. | Investigate and document provenance. Do not silently regenerate hashes to declare integrity. |
| AUD-11 | Latest training evidence, recovery/legacy folders, handoff and course inputs are untracked in the parent repository. | Agree a stable submission/version/archive boundary; do not commit without instruction. |

Other interpretation limits:

- Forty seeded faults, twelve logged training defects, test cases, assertions, requests and JMeter samples are different counting units. Full seed coverage needs a traceable seed-to-defect mapping; respect the instructor-only package boundary.
- The Gate 4 runtime JSON records successful TC-38 checks and six Edge smoke routes, but does not itself include a commit SHA. Preserve the surrounding report's build attribution and seek stronger metadata if further proof is required.
- Baseline parity is useful evidence, but is not an independent specification oracle for correctness.
- Existing source URLs and standards references were not revalidated online during this local-file audit.

## 6. Important evidence locations

- Training reports: `LocalTour_SQA_QC_Working/07_Training_Repair_Cycle/`.
- Gate 4 report: `07_Training_Repair_Cycle/ROUND_02/QA_Feedback/GATE4_SUPPLEMENTARY_RESOLUTION.md` under the working package.
- Gate 4 raw results: `05_Evidence/training/round_02_gate4_fix/gate4_tc38_and_edge_results.json`.
- SonarQube issue/gate/measures outputs: `05_Evidence/training/round_02_gate4_fix/sonarqube/`.
- Raw HTTP/DB Round 2: `05_Evidence/training/round_02/logs/round2_http_db_qa.log` (UTF-16 output; decode correctly).
- Performance raw data: `05_Evidence/training/round_02/jmeter/{recovery,reference}_10vu.jtl`.
- Final PHP output: `05_Evidence/training/final_verification/logs/php_automated_final.log`.
- Final Postman output: `05_Evidence/training/final_verification/postman/final_regression_recovery.junit.xml`.
- Hash indexes: `EVIDENCE_INDEX.csv` in each QA feedback folder and `ROUND_01/DEV_Fix_Notes/`.
- Reference-build consolidated TAP evidence: `05_Evidence/supplementary/2026-12-02-consolidated/`.

## 7. Next work, when requested

1. Resolve report-critical evidence/calculation findings without altering historical originals.
2. Establish final scope, evaluated builds and a case-level results table.
3. Write the five chapters using the companion document's source map.
4. Add a cost-of-quality analysis, configuration-management explanation, worked test/structural-analysis examples and a measurable improvement roadmap.
5. Complete front matter, citations, appendix index, actual contributions/AI disclosure, presentation and defence preparation.

The current request is documentation only. This handoff does not authorize application repairs, new test campaigns, screenshots, external coordination, or publication.
